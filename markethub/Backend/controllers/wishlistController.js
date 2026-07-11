const Wishlist = require("../models/Wishlist");

// =========================
// Get Wishlist
// =========================
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({
      user: req.user.id,
    }).populate("product");

    res.json(wishlist);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// =========================
// Add To Wishlist
// =========================
exports.addWishlist = async (req, res) => {

  try {

    const { productId } = req.body;

    const exist = await Wishlist.findOne({
      user: req.user.id,
      product: productId,
    });

    if (exist) {
      return res.json({
        message: "Already Exists",
      });
    }

    const item = await Wishlist.create({
      user: req.user.id,
      product: productId,
    });

    res.status(201).json(item);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};

// =========================
// Remove Wishlist
// =========================
exports.removeWishlist = async (req, res) => {

  try {

    await Wishlist.findByIdAndDelete(req.params.id);

    res.json({
      message: "Removed",
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};