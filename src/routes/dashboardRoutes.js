const express = require("express");
const router = express.Router();

const {
  getDashboardSummary,
  getCategorySummary,
  getMonthlyTrends,
  getRecentActivity
} = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


router.get("/summary", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getDashboardSummary);

router.get("/category-summary", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getCategorySummary);

router.get("/monthly-trends", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getMonthlyTrends);

router.get("/recent-activity", authMiddleware, authorizeRoles("admin", "analyst", "viewer"), getRecentActivity);

module.exports = router;