const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("🚀 Hello from Docker Node.js!");
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});