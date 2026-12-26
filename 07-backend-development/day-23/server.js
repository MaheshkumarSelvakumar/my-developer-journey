const express = require("express");
const app = express();

const snacks = [
  { id: 1, name: "Murukku", price: 60 },
  { id: 2, name: "Banana chips", price: 80 },
];

app.get("/snacks", (req, res) => {
  res.json(snacks);
});

app.get("/snacks/:id", (req, res) => {
  const idText = req.params.id;

  // Check the text: first digit 1-9, then any number of digits
  if (!/^[1-9]\d*$/.test(idText)) {
    return res.status(400).json({ error: "Invalid snack ID" });
  }

  const id = Number(idText);

  // Check that the number is small enough to be exact
  if (!Number.isSafeInteger(id)) {
    return res.status(400).json({ error: "Invalid snack ID" });
  }

  const snack = snacks.find((s) => s.id === id);
  if (!snack) {
    return res.status(404).json({ error: "Snack not found" });
  }
  res.json(snack);
});

app.use(express.json());
const orders = [];

app.post("/orders", (req, res) => {
  // 1 and 2: content type, then body
  if (
    !req.is("application/json") ||
    !req.body ||
    typeof req.body !== "object" ||
    Array.isArray(req.body)
  ) {
    return res.status(400).json({ error: "Order body is required" });
  }

  const { name, snackId, quantity } = req.body;

  // 3: name is present and is a non-empty string
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "Name is required" });
  }

  const trimmedName = name.trim();

  // 4: name length
  if (trimmedName.length > 50) {
    return res.status(400).json({ error: "Name must be at most 50 characters" });
  }

  // 5: quantity
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    return res.status(400).json({ error: "Quantity must be 1 to 99" });
  }

  // 6: snack ID
  if (!Number.isSafeInteger(snackId) || snackId <= 0) {
    return res.status(400).json({ error: "Invalid snack ID" });
  }

  // 7: find the snack
  const snack = snacks.find((s) => s.id === snackId);
  if (!snack) {
    return res.status(404).json({ error: "Snack not found" });
  }

  // 8: create the order
  const order = {
    id: orders.length + 1,
    name: trimmedName,
    snackId,
    quantity,
    total: snack.price * quantity,
  };
  orders.push(order);
  res.status(201).json(order);
});

app.get("/orders/:id", (req, res) => {
  const idText = req.params.id;

  // Check the text: first digit 1-9, then any number of digits
  if (!/^[1-9]\d*$/.test(idText)) {
    return res.status(400).json({ error: "Invalid order ID" });
  }

  const id = Number(idText);

  // Check that the number is small enough to be exact
  if (!Number.isSafeInteger(id)) {
    return res.status(400).json({ error: "Invalid order ID" });
  }

  const order = orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  next(err);
});


app.listen(3000);