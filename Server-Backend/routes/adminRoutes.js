// routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const {
  getDashboardStats,
  getOrders,
  getComplaintById,
  getAllComplaints,
} = require("../controllers/adminController");

router.get("/dashboard-stats", getDashboardStats);
router.get("/orders", getOrders);

// Complaint routes
router.get("/complaint", getAllComplaints); // Get all complaints
router.get("/complaint/:id", getComplaintById); // Get complaint by ID

module.exports = router;