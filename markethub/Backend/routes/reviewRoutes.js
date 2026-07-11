const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  addReview,
  getReviews,
} = require("../controllers/reviewController");

router.get("/:productId", getReviews);

router.post("/:productId", auth, addReview);

module.exports = router;