const express = require("express");
const router = express.Router();
const db = require("../db");

// Add lead
router.post("/", async (req, res) => {
  const { name, phone, source } = req.body;
  const result = await db.query(
    "INSERT INTO leads (name, phone, source) VALUES ($1,$2,$3) RETURNING *",
    [name, phone, source]
  );
  res.json(result.rows[0]);
});

// Get all
router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM leads ORDER BY id DESC");
  res.json(result.rows);
});

// Update status
router.put("/:id", async (req, res) => {
  const { status } = req.body;
  const result = await db.query(
    "UPDATE leads SET status=$1 WHERE id=$2 RETURNING *",
    [status, req.params.id]
  );
  res.json(result.rows[0]);
});

// Delete
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM leads WHERE id=$1", [req.params.id]);
  res.json({ message: "Deleted" });
});

module.exports = router;