const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

// In-memory store. For production, replace with a database
// (e.g. MongoDB Atlas, PostgreSQL on Render, etc.)
const plans = new Map();

// Create a new plan
router.post("/", (req, res) => {
  const id = uuidv4();
  const plan = {
    id,
    data: req.body.data || {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  plans.set(id, plan);
  res.status(201).json(plan);
});

// Get a plan by ID
router.get("/:id", (req, res) => {
  const plan = plans.get(req.params.id);
  if (!plan) {
    return res.status(404).json({ error: "Plan not found" });
  }
  res.json(plan);
});

// Update a plan
router.put("/:id", (req, res) => {
  const plan = plans.get(req.params.id);
  if (!plan) {
    return res.status(404).json({ error: "Plan not found" });
  }
  plan.data = req.body.data || plan.data;
  plan.updatedAt = new Date().toISOString();
  plans.set(req.params.id, plan);
  res.json(plan);
});

// Delete a plan
router.delete("/:id", (req, res) => {
  if (!plans.has(req.params.id)) {
    return res.status(404).json({ error: "Plan not found" });
  }
  plans.delete(req.params.id);
  res.json({ message: "Plan deleted" });
});

// List all plans (for admin/debug)
router.get("/", (_req, res) => {
  const all = Array.from(plans.values()).sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );
  res.json(all);
});

module.exports = router;
