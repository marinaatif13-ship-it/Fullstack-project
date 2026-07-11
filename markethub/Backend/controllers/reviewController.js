const Review = require("../models/review");
const Product = require("../models/product");

// ==========================
// Add Review
// ==========================

exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.create({
      product: req.params.productId,
      user: req.user.id,
      rating,
      comment,
    });

    const reviews = await Review.find({
      product: req.params.productId,
    });

    const average =
      reviews.reduce((sum, item) => sum + item.rating, 0) /
      reviews.length;

    await Product.findByIdAndUpdate(req.params.productId, {
      rating: average.toFixed(1),
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ==========================
// Get Reviews
// ==========================

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      product: req.params.productId,
    }).populate("user", "name");

    res.json(reviews);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};