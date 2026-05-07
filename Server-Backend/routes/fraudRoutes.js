const express = require("express");
const router = express.Router();
const { getFraudAnalytics } = require("../controllers/fraudController");

router.get("/analytics", getFraudAnalytics);

module.exports = router;