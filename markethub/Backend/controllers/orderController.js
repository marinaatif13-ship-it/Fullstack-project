// ==========================
// Cancel Order
// ==========================
exports.cancelOrder = async (req, res) => {
  try {

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (order.status !== "Pending") {
      return res.status(400).json({
        message: "Only pending orders can be cancelled",
      });
    }

    order.status = "Cancelled";

    await order.save();

    res.json({
      message: "Order Cancelled Successfully",
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};