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

app.listen(3000);