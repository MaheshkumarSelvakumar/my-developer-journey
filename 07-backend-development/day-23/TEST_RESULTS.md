## Test 21 — Prediction before execution

Expected status: `HTTP/1.1 201 Created`

Expected body:
```json
{"id":2,"name":"Asha","snackId":2,"quantity":3,"total":240}
```

Reason: `req.is("application/json")` accepts the charset parameter. Test 1 has already created an order with ID 1, so `orders.length + 1` will produce ID 2. The total remains 80 × 3 = 240.

Confidence: [Likely]

## Actual results

### Session 1 — GET regression tests

**GET Test 1**
```text
HTTP/1.1 200 OK
[{"id":1,"name":"Murukku","price":60},{"id":2,"name":"Banana chips","price":80}]
```

**GET Test 2**
```text
HTTP/1.1 200 OK
{"id":2,"name":"Banana chips","price":80}
```

**GET Test 3**
```text
HTTP/1.1 404 Not Found
{"error":"Snack not found"}
```

**GET Test 4**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**GET Test 5**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**GET Test 6**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**GET Test 7**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**GET Test 8**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**GET Test 9**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**GET Test 10**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

All 10 GET regression tests matched my predictions.

### Session 1 — POST acceptance tests

**Test 2 — Whitespace-only name**
```text
HTTP/1.1 400 Bad Request
{"error":"Name is required"}
```

**Test 3 — String quantity**
```text
HTTP/1.1 400 Bad Request
{"error":"Quantity must be 1 to 99"}
```

**Test 4 — Nonexistent snack**

I accidentally skipped this test during Session 1. I executed it separately after Session 4 and recorded its actual output below.

**Test 6 — String snack ID**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**Test 7 — Name exceeding 50 characters**
```text
HTTP/1.1 400 Bad Request
{"error":"Name must be at most 50 characters"}
```

**Test 9 — Quantity zero**
```text
HTTP/1.1 400 Bad Request
{"error":"Quantity must be 1 to 99"}
```

**Test 10 — Quantity 100**
```text
HTTP/1.1 400 Bad Request
{"error":"Quantity must be 1 to 99"}
```

**Test 11 — Decimal snack ID**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**Test 12 — Snack ID zero**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**Test 13 — Unsafe snack ID**
```text
HTTP/1.1 400 Bad Request
{"error":"Invalid snack ID"}
```

**Test 14 — Missing body and content type**
```text
HTTP/1.1 400 Bad Request
{"error":"Order body is required"}
```

**Test 16 — Numeric name**
```text
HTTP/1.1 400 Bad Request
{"error":"Name is required"}
```

**Test 17 — Decimal quantity**
```text
HTTP/1.1 400 Bad Request
{"error":"Quantity must be 1 to 99"}
```

**Test 18 — Empty object**
```text
HTTP/1.1 400 Bad Request
{"error":"Name is required"}
```

**Test 19 — Empty array**
```text
HTTP/1.1 400 Bad Request
{"error":"Order body is required"}
```

**Test 20 — Incorrect content type**
```text
HTTP/1.1 400 Bad Request
{"error":"Order body is required"}
```

**Test 1 — Valid order**
```text
HTTP/1.1 201 Created
{"id":1,"name":"Asha","snackId":2,"quantity":3,"total":240}
```

The returned ID is 1, confirming that none of the preceding 15 invalid requests in this session consumed an order ID.

**Test 21 — Charset acceptance**
```text
HTTP/1.1 201 Created
{"id":2,"name":"Asha","snackId":2,"quantity":3,"total":240}
```

The server accepted `application/json; charset=utf-8`. The order received ID 2 and the total remained 240, matching my prediction.

### Session 2 — Test 5: Sequential order IDs

**First valid request**
```text
HTTP/1.1 201 Created
{"id":1,"name":"Asha","snackId":2,"quantity":3,"total":240}
```

**Invalid middle request**
```text
HTTP/1.1 400 Bad Request
{"error":"Quantity must be 1 to 99"}
```

**Second valid request**
```text
HTTP/1.1 201 Created
{"id":2,"name":"Asha","snackId":2,"quantity":3,"total":240}
```

The second successful order received ID 2 instead of 3, confirming that the invalid middle request did not consume an ID.

### Session 3 — Test 8: Customer-provided price, total and ID

```text
HTTP/1.1 201 Created
{"id":1,"name":"Asha","snackId":1,"quantity":2,"total":120}
```

The server ignored the customer-provided ID, price and total. It trimmed the customer name and calculated the total using the server's snack price.

### Session 4 — Test 15: Maximum boundaries

```text
HTTP/1.1 201 Created
{"id":1,"name":"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwx","snackId":1,"quantity":99,"total":5940}
```

The server accepted a name of exactly 50 characters and a quantity of 99. The total was 60 × 99 = 5940.

### Additional session — Missed Test 4

I restarted the server and executed the missing Test 4 separately.

**Test 4 — Nonexistent snack ID 7**
```text
HTTP/1.1 404 Not Found
{"error":"Snack not found"}
```

Without restarting, I sent a valid order to verify that Test 4 did not consume an order ID.

**Additional valid request**
```text
HTTP/1.1 201 Created
{"id":1,"name":"Asha","snackId":2,"quantity":3,"total":240}
```

Both results matched the predictions.

### Additional Test — Zero-length JSON body

Prediction before execution:
- Expected status: HTTP/1.1 400 Bad Request
- Expected body: `{"error":"Order body is required"}`
- Confidence: [Likely]

Command:
```powershell
curl.exe -i -X POST http://localhost:3000/orders -H "Content-Type: application/json"
```

Actual output:
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 34
ETag: W/"22-2b+rdkGFGF32NCbrPOdB3axvCRE"
Date: Thu, 24 Dec 2026 12:13:56 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Order body is required"}
```

Result: PASS. Prediction matched.

Confidence: [Certain]

## Final test summary

- GET regression tests: 10/10 passed.
- POST acceptance tests: 21/21 passed.
- Total acceptance test cases: 31/31 passed.
- Individual acceptance HTTP requests: 33/33 matched.
- Additional order ID verification: passed.
- Additional zero-length JSON body test: passed.
- Acceptance test status or response body mismatches: 0.
- Bug hunt: confirmed malformed JSON returns an HTML error response instead of JSON.

Confidence: [Certain] for the observed status codes and response bodies.

Execution deviation: Test 4 was accidentally skipped during Session 1 and verified separately, followed by a valid request to confirm that no order ID was consumed.

Known coverage gap: Unicode name-length behaviour remains untested.

Known issue: Malformed JSON error handling must be fixed on a separate branch before deployment.

The feature implementation (d41dc42) and initial documentation update (cf08859) were committed and pushed. The reproduced sanitized response below was added for final PR review.

## Bug Hunt – Malformed JSON

- Input: `{"name":`
- Prediction: HTTP 400, `text/html`, HTML body.
- Desired behaviour: HTTP 400 with a JSON error response (`{"error":...}`).
- Actual: HTTP 400 Bad Request.
- Content-Type: text/html; charset=utf-8.
- Response: HTML error page containing a SyntaxError and stack trace.
- Error: Unexpected end of JSON input.
- The HTML response exposed local project paths in its stack trace.
- The request was rejected before reaching the orders route.
- No order was created.
- The server remained operational.
- A subsequent valid request returned HTTP 201 Created.

Status: Confirmed known issue.

Resolution: Fix malformed JSON error handling on a separate branch before deployment.

### Reproduced bug-hunt evidence — 24 Dec 2026

Prediction before execution: HTTP 400, `text/html`, HTML body containing a SyntaxError and stack trace. [Likely]

Command (PowerShell):
```powershell
$payload = Join-Path $env:TEMP "malformed.json"
[System.IO.File]::WriteAllText($payload, '{"name":')
$result = curl.exe -s -i -X POST http://localhost:3000/orders -H "Content-Type: application/json" --data-binary "@$payload"
```

Actual response (local project paths replaced with `<project>`; response headers, including the original Content-Length, preserved):
```text
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Security-Policy: default-src 'none'
X-Content-Type-Options: nosniff
Content-Type: text/html; charset=utf-8
Content-Length: 1239
Date: Thu, 24 Dec 2026 12:35:51 GMT
Connection: keep-alive
Keep-Alive: timeout=5

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>SyntaxError: Unexpected end of JSON input<br> &nbsp; &nbsp;at JSON.parse (&lt;anonymous&gt;)<br> &nbsp; &nbsp;at parse (<project>\node_modules\body-parser\lib\types\json.js:93:21)<br> &nbsp; &nbsp;at <project>\node_modules\body-parser\lib\read.js:194:18<br> &nbsp; &nbsp;at AsyncResource.runInAsyncScope (node:async_hooks:228:14)<br> &nbsp; &nbsp;at invokeCallback (<project>\node_modules\raw-body\index.js:238:16)<br> &nbsp; &nbsp;at done (<project>\node_modules\raw-body\index.js:227:7)<br> &nbsp; &nbsp;at IncomingMessage.onEnd (<project>\node_modules\raw-body\index.js:287:7)<br> &nbsp; &nbsp;at IncomingMessage.emit (node:events:508:28)<br> &nbsp; &nbsp;at endReadableNT (node:internal/streams/readable:1729:12)<br> &nbsp; &nbsp;at process.processTicksAndRejections (node:internal/process/task_queues:90:21)</pre>
</body>
</html>
```

Result: Prediction matched. The malformed JSON bug was reproduced. [Certain]

Privacy verification: The sanitized response was searched for the Windows username and absolute C-drive paths; the command returned no matches.
