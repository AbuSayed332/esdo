

const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());


let items = [
  { id: 1, name: "Item One", description: "First item" },
  { id: 2, name: "Item Two", description: "Second item" },
];
let nextId = 3;


app.get("/loan", (req, res) => {
  res.json({ success: true, data: items });
});


app.get("/loan/:id", (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ success: false, message: "Item not found" });
  res.json({ success: true, data: item });
});


app.post("/loan", (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ success: false, message: "Name is required" });

  const newItem = { id: nextId++, name, description: description || "" };
  items.push(newItem);
  res.status(201).json({ success: true, data: newItem });
});


app.put("/loan/:id", (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: "Item not found" });

  const { name, description } = req.body;
  items[index] = { ...items[index], ...(name && { name }), ...(description !== undefined && { description }) };
  res.json({ success: true, data: items[index] });
});


app.delete("/loans/:id", (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: "Item not found" });

  const deleted = items.splice(index, 1)[0];
  res.json({ success: true, data: deleted });
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});