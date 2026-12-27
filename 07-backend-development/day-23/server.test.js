const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const net = require("node:net");
const path = require("node:path");
const { setTimeout: sleep } = require("node:timers/promises");
const { once } = require("node:events");

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;
const SERVER_PATH = path.join(__dirname, "server.js");
const START_TIMEOUT_MS = 5000;
const REQUEST_TIMEOUT_MS = 3000;
const RETRY_INTERVAL_MS = 100;

// This code runs inside the child process, before server.js is loaded.
// It wraps Node's listen() so the child can tell us when ITS server is listening.
// process.send() uses IPC: a private channel between parent and child.
const CHILD_BOOTSTRAP = `
  const net = require("node:net");
  const originalListen = net.Server.prototype.listen;
  net.Server.prototype.listen = function (...args) {
    this.once("listening", () => process.send("listening"));
    return originalListen.apply(this, args);
  };
  // If the test process disappears, do not stay running in the background.
  process.on("disconnect", () => process.exit());
  require(process.argv[1]);
`;

let serverProcess;
let serverFailure; // Describes why the child stopped, if it did
let serverErrorOutput = "";

// Resolves to true if something accepts a connection on this address.
function isPortInUse(host) {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host, port: PORT });

    socket.setTimeout(1000);
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("timeout", () => {
      socket.destroy();
      reject(new Error(`Timed out while checking port ${PORT} on ${host}`));
    });
    socket.once("error", (error) => {
      socket.destroy();
      // These codes mean nothing is listening, or IPv6 is unavailable.
      const freeCodes = [
        "ECONNREFUSED",
        "EADDRNOTAVAIL",
        "EAFNOSUPPORT",
        "ENETUNREACH",
      ];
      if (freeCodes.includes(error.code)) {
        resolve(false);
      } else {
        reject(error);
      }
    });
  });
}

function startServer() {
  serverProcess = spawn(
    process.execPath,
    ["-e", CHILD_BOOTSTRAP, SERVER_PATH],
    // stdin, stdout, stderr, and the IPC channel
    { stdio: ["ignore", "inherit", "pipe", "ipc"] },
  );

  serverProcess.stderr.on("data", (chunk) => {
    serverErrorOutput += chunk;
  });
  serverProcess.on("error", (error) => {
    serverFailure = `Server process error: ${error.message}`;
  });
  serverProcess.on("exit", (code, signal) => {
    serverFailure = `Server exited (code ${code}, signal ${signal})`;
  });
}

// Wait for the child to say its server is listening.
function waitForListening() {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Server did not start listening.\n${serverErrorOutput}`));
    }, START_TIMEOUT_MS);

    serverProcess.once("message", (message) => {
      clearTimeout(timer);
      if (message === "listening") {
        resolve();
      } else {
        reject(new Error("Unexpected message from the server process"));
      }
    });
    // "close" fires after the process ends and its error output is read.
    serverProcess.once("close", () => {
      clearTimeout(timer);
      reject(new Error(`${serverFailure}\n${serverErrorOutput}`));
    });
    serverProcess.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
  });
}

// Confirm the server also answers HTTP requests, retrying until a deadline.
async function waitForHttp() {
  const deadline = Date.now() + START_TIMEOUT_MS;
  let lastProblem = "no response";

  while (Date.now() < deadline) {
    assert.equal(serverFailure, undefined, serverErrorOutput);

    try {
      const response = await fetch(`${BASE_URL}/snacks`, {
        signal: AbortSignal.timeout(500),
      });
      await response.arrayBuffer(); // Finish reading the response
      if (response.status === 200) {
        return;
      }
      lastProblem = `status ${response.status}`;
    } catch (error) {
      lastProblem = error.message;
    }

    await sleep(RETRY_INTERVAL_MS);
  }

  throw new Error(`Server was not ready in time: ${lastProblem}`);
}

async function stopServer() {
  const child = serverProcess;

  // Nothing to stop if it never started or has already exited.
  if (!child || child.pid === undefined) return;
  if (child.exitCode !== null || child.signalCode !== null) return;

  const exited = once(child, "exit", { signal: AbortSignal.timeout(3000) });
  child.kill(); // Stops only the process this file started

  try {
    await exited;
  } catch {
    const forced = once(child, "exit", { signal: AbortSignal.timeout(3000) });
    child.kill("SIGKILL");
    await forced;
  }
}

// Send one order and check the status, header and complete body.
async function checkOrder(requestBody, expectedStatus, expectedBody) {
  assert.equal(serverFailure, undefined, serverErrorOutput);

  const response = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: requestBody, // Already a string, so it is sent unchanged
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  assert.equal(response.status, expectedStatus);
  assert.equal(
    response.headers.get("content-type"),
    "application/json; charset=utf-8",
  );
  assert.deepEqual(await response.json(), expectedBody);
}

// Request one order and check the status, header and complete body.
async function checkGetOrder(idText, expectedStatus, expectedBody) {
  assert.equal(serverFailure, undefined, serverErrorOutput);

  const response = await fetch(`${BASE_URL}/orders/${idText}`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  assert.equal(response.status, expectedStatus);
  assert.equal(
    response.headers.get("content-type"),
    "application/json; charset=utf-8",
  );
  assert.deepEqual(await response.json(), expectedBody);
}

describe("POST /orders", () => {
  const brokenJson = '{"name":"Asha","snackId":2,"quantity":}';

  before(async () => {
    for (const host of ["127.0.0.1", "::1"]) {
      if (await isPortInUse(host)) {
        throw new Error(
          `Port ${PORT} is already in use. Stop the existing server, then run the tests again.`,
        );
      }
    }

    try {
      startServer();
      await waitForListening();
      await waitForHttp();
    } catch (error) {
      await stopServer(); // Clean up if startup fails
      throw error;
    }
  });

  after(stopServer);

  // Tests in this group run one at a time, in the order written.
  it("GET /orders/1 returns 404 before any order exists", async () => {
    await checkGetOrder("1", 404, { error: "Order not found" });
  });

  it("Test 1: rejects broken JSON", async () => {
    await checkOrder(brokenJson, 400, { error: "Invalid JSON" });
  });

  it("Test 2: creates order 1", async () => {
    const body = JSON.stringify({ name: "Asha", snackId: 2, quantity: 3 });
    await checkOrder(body, 201, {
      id: 1,
      name: "Asha",
      snackId: 2,
      quantity: 3,
      total: 240,
    });
  });

  it("Test 3: rejects quantity 0", async () => {
    const body = JSON.stringify({ name: "Asha", snackId: 2, quantity: 0 });
    await checkOrder(body, 400, { error: "Quantity must be 1 to 99" });
  });

  it("Test 4a: rejects broken JSON again", async () => {
    await checkOrder(brokenJson, 400, { error: "Invalid JSON" });
  });

  it("Test 4b: creates order 2", async () => {
    const body = JSON.stringify({ name: "Mahesh", snackId: 1, quantity: 2 });
    await checkOrder(body, 201, {
      id: 2,
      name: "Mahesh",
      snackId: 1,
      quantity: 2,
      total: 120,
    });
  });

  it("GET /orders/1 returns order 1", async () => {
    await checkGetOrder("1", 200, {
      id: 1,
      name: "Asha",
      snackId: 2,
      quantity: 3,
      total: 240,
    });
  });

  it("GET /orders/2 returns order 2", async () => {
    await checkGetOrder("2", 200, {
      id: 2,
      name: "Mahesh",
      snackId: 1,
      quantity: 2,
      total: 120,
    });
  });

  it("GET /orders/abc returns 400", async () => {
    await checkGetOrder("abc", 400, { error: "Invalid order ID" });
  });

  it("GET /orders/99 returns 404", async () => {
    await checkGetOrder("99", 404, { error: "Order not found" });
  });

  it("GET /orders/0 returns 400", async () => {
    await checkGetOrder("0", 400, { error: "Invalid order ID" });
  });

  it("GET /orders/-1 returns 400", async () => {
    await checkGetOrder("-1", 400, { error: "Invalid order ID" });
  });

  it("GET /orders/2.5 returns 400", async () => {
    await checkGetOrder("2.5", 400, { error: "Invalid order ID" });
  });

  it("GET /orders/01 returns 400", async () => {
    await checkGetOrder("01", 400, { error: "Invalid order ID" });
  });

  it("GET /orders/1e0 returns 400", async () => {
    await checkGetOrder("1e0", 400, { error: "Invalid order ID" });
  });

  it("GET /orders/9007199254740992 returns 400", async () => {
    await checkGetOrder("9007199254740992", 400, { error: "Invalid order ID" });
  });

  describe("GET /snacks routes", () => {
    // Request a snack route and check the status, header and complete body.
    async function checkGetSnack(route, expectedStatus, expectedBody) {
      assert.equal(serverFailure, undefined, serverErrorOutput);

      const response = await fetch(`${BASE_URL}${route}`, {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      assert.equal(response.status, expectedStatus);
      assert.equal(
        response.headers.get("content-type"),
        "application/json; charset=utf-8",
      );
      assert.deepEqual(await response.json(), expectedBody);
    }

    it("GET /snacks returns all snacks", async () => {
      await checkGetSnack("/snacks", 200, [
        { id: 1, name: "Murukku", price: 60 },
        { id: 2, name: "Banana chips", price: 80 },
      ]);
    });

    it("GET /snacks/1 returns Murukku", async () => {
      await checkGetSnack("/snacks/1", 200, {
        id: 1,
        name: "Murukku",
        price: 60,
      });
    });

    it("GET /snacks/2 returns Banana chips", async () => {
      await checkGetSnack("/snacks/2", 200, {
        id: 2,
        name: "Banana chips",
        price: 80,
      });
    });

    it("GET /snacks/99 returns 404", async () => {
      await checkGetSnack("/snacks/99", 404, { error: "Snack not found" });
    });

    it("GET /snacks/abc returns 400", async () => {
      await checkGetSnack("/snacks/abc", 400, { error: "Invalid snack ID" });
    });

    it("GET /snacks/0 returns 400", async () => {
      await checkGetSnack("/snacks/0", 400, { error: "Invalid snack ID" });
    });

    it("GET /snacks/-1 returns 400", async () => {
      await checkGetSnack("/snacks/-1", 400, { error: "Invalid snack ID" });
    });

    it("GET /snacks/2.5 returns 400", async () => {
      await checkGetSnack("/snacks/2.5", 400, { error: "Invalid snack ID" });
    });

    it("GET /snacks/01 returns 400", async () => {
      await checkGetSnack("/snacks/01", 400, { error: "Invalid snack ID" });
    });

    it("GET /snacks/1e0 returns 400", async () => {
      await checkGetSnack("/snacks/1e0", 400, { error: "Invalid snack ID" });
    });

    it("GET /snacks/9007199254740992 returns 400", async () => {
      await checkGetSnack("/snacks/9007199254740992", 400, {
        error: "Invalid snack ID",
      });
    });
  });
});
