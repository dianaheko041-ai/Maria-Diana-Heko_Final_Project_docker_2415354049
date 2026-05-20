const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

app.get("/", (req, res) => {
  res.send("Docker App Running");
});

app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send(err);
    }

    res.json(result);
  });
});

app.post("/users", (req, res) => {
  const { name } = req.body;

  db.query(
    "INSERT INTO users(name) VALUES(?)",
    [name],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send(err);
      }

      res.json({ message: "User added" });
    }
  );
});

app.put("/users/:id", (req, res) => {
  const { name } = req.body;

  db.query(
    "UPDATE users SET name=? WHERE id=?",
    [name, req.params.id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send(err);
      }

      res.json({ message: "User updated" });
    }
  );
});

app.delete("/users/:id", (req, res) => {
  db.query(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send(err);
      }

      res.json({ message: "User deleted" });
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});