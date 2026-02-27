import { Router } from "express";
import { getAllPlans, getPlan, getPlanByToken, savePlan, deletePlan } from "../db.js";

const router = Router();

// List all saved ACP plans
router.get("/", (req, res) => {
  const plans = getAllPlans();
  res.json(plans);
});

// Get a shared ACP plan by token (must be before /:id to avoid conflict)
router.get("/share/:token", (req, res) => {
  const plan = getPlanByToken(req.params.token);

  if (!plan) {
    return res.status(404).json({ error: "Shared plan not found" });
  }

  // Return only the data needed for read-only view (no internal id)
  res.json({
    data: plan.data,
    spokesperson_name: plan.spokesperson_name,
    updated_at: plan.updated_at,
  });
});

// Get a single ACP plan by ID
router.get("/:id", (req, res) => {
  const plan = getPlan(Number(req.params.id));

  if (!plan) {
    return res.status(404).json({ error: "Plan not found" });
  }

  res.json(plan);
});

// Create or update an ACP plan
router.post("/", (req, res) => {
  const { id, ...planData } = req.body;
  const result = savePlan(planData, id ? Number(id) : null);

  res.status(id ? 200 : 201).json(result);
});

// Delete an ACP plan
router.delete("/:id", (req, res) => {
  const deleted = deletePlan(Number(req.params.id));

  if (!deleted) {
    return res.status(404).json({ error: "Plan not found" });
  }

  res.json({ message: "Plan deleted" });
});

export default router;
