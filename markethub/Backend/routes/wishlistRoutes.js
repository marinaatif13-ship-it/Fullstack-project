const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  getWishlist,
  addWishlist,
  removeWishlist,
} = require("../controllers/wishlistController");

router.get("/", auth, getWishlist);

router.post("/", auth, addWishlist);

router.delete("/:id", auth, removeWishlist);

module.exports = router;