const express = require("express");
const router = express.Router();

const {
  getInsights,
  getRecommendations
} = require("../controllers/accountController");

// 📊 Insights
router.get("/insights/:userId", getInsights);

// 🛍️ Recommendations
router.get("/recommendations/:userId", getRecommendations);

module.exports = router;