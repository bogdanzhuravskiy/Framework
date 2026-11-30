const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const dataFile = path.join(__dirname, "data.json");

app.use(express.json());

app.post("/api", (req, res) => {
  const { login, firstName, lastName } = req.body;
  const users = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  users.push({ login, firstName, lastName });
  fs.writeFileSync(dataFile, JSON.stringify(users, null, 2));
  res.json({ message: "Дані отримано", data: { login, firstName, lastName } });
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
