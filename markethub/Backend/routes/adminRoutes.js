const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  getDashboard,
  getUsers,
  getProducts,
  getOrders,
} = require("../controllers/adminController");

router.get("/dashboard", auth, getDashboard);
router.get("/users", auth, getUsers);
router.get("/products", auth, getProducts);
router.get("/orders", auth, getOrders);

module.exports = router;