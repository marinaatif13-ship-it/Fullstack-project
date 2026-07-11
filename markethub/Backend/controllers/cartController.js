const Cart = require("../models/Cart");

// Get Cart
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.find({ user: req.user.id }).populate("product");

    res.json(cart);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Add To Cart
exports.addToCart = async (req, res) => {
  try {

    const { productId } = req.body;

    let cart = await Cart.findOne({
      user: req.user.id,
      product: productId,
    });

    if (cart) {
      cart.quantity += 1;
      await cart.save();

      return res.json(cart);
    }

    cart = await Cart.create({
      user: req.user.id,
      product: productId,
    });

    res.status(201).json(cart);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Delete Item
exports.removeItem = async (req, res) => {
  try {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Item Removed",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};



// ==========================
// Increase Quantity
// ==========================
exports.increaseQuantity = async (req, res) => {

    try {

        const cart = await Cart.findById(req.params.id);

        cart.quantity++;

        await cart.save();

        res.json(cart);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};



// ==========================
// Decrease Quantity
// ==========================
exports.decreaseQuantity = async (req, res) => {

    try {

        const cart = await Cart.findById(req.params.id);

        if (cart.quantity > 1) {

            cart.quantity--;

            await cart.save();

        }

        res.json(cart);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};







// ==========================
// Clear Cart
// ==========================
exports.clearCart = async (req, res) => {

    try {

        await Cart.deleteMany({
            user: req.user.id,
        });

        res.json({
            message: "Cart Cleared",
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};
