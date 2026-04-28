const express = require("express");
const router = express.Router();
const db = require("../db");
// const axios = require("axios");

router.get("/payments", (req, res) => {
  db.query("SELECT * FROM payments", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// GET payment by ID
router.get("/payments/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM payments WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0) return res.status(404).json({ message: "Payment not found" });
    res.json(results[0]);
  });
});

// POST - buat payment baru
router.post("/payments", (req, res) => {
  const { order_id, user_id, amount, method } = req.body;
  const query = "INSERT INTO payments (order_id, user_id, amount, method, status) VALUES (?, ?, ?, ?, 'pending')";
  db.query(query, [order_id, user_id, amount, method], (err, results) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ message: "Payment created", payment_id: results.insertId });
  });
});

module.exports = router;