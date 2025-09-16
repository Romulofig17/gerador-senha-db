const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database("./senhas.db");

db.run(`CREATE TABLE IF NOT EXISTS senhas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  senha TEXT,
  data TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`);

app.post("/senhas", (req, res) => {
  const { senha } = req.body;
  if (!senha) return res.status(400).json({ error: "Senha não fornecida" });

  db.run("INSERT INTO senhas (senha) VALUES (?)", [senha], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, senha });
  });
});

app.get("/senhas", (req, res) => {
  db.all("SELECT * FROM senhas ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(3000, () => console.log("✅ Servidor rodando em http://localhost:3000"));
