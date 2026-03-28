const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  generateIndividualPlan,
  generateCouplePlan,
  getPlanHistory,
  getPlanById,
} = require("../controllers/financeController");

// Protected routes
router.post("/plan/individual", auth, generateIndividualPlan);
router.post("/plan/couple", auth, generateCouplePlan);
router.get("/plans/history", auth, getPlanHistory);
router.get("/plan/:planId", auth, getPlanById);

module.exports = router;
