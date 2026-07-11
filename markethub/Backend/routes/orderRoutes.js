const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const {
  createOrder,
  getOrders,
} = require("../controllers/orderController");
router.put("/:id/cancel", auth, cancelOrder);
router.post("/", auth, createOrder);

router.get("/", auth, getOrders);

module.exports = router;