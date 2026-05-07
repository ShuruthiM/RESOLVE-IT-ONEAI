const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");

const {
  placeOrder,
  getMyOrders,
  getSingleOrder
} = require("../controllers/orderController");

router.get("/my-orders", verifyToken, getMyOrders);
router.get("/:id", verifyToken, getSingleOrder);
router.post("/", verifyToken, placeOrder);

module.exports = router;