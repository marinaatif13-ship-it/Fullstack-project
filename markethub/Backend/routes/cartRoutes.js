const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

    getCart,

    addToCart,

    removeItem,

    increaseQuantity,

    decreaseQuantity,

    clearCart,

} = require("../controllers/cartController");

router.get("/", auth, getCart);

router.post("/", auth, addToCart);

router.delete("/:id", auth, removeItem);

router.put("/increase/:id", auth, increaseQuantity);

router.put("/decrease/:id", auth, decreaseQuantity);

router.delete("/", auth, clearCart);

module.exports = router;