const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploads");

const {
  getProducts,
  getProduct,
  getSellerProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// Public Routes
router.get("/", getProducts);

router.get("/:id", getProduct);
router.get("/:id", getProduct);
// Seller Routes
router.get("/seller", auth, getSellerProducts);

router.post(
  "/",
  auth,
  upload.single("image"),
  createProduct
);

router.put(
  "/:id",
  auth,
  upload.single("image"),
  updateProduct
);

router.delete(
  "/:id",
  auth,
  deleteProduct
);
router.get("/search", searchProducts);

const {
  getProducts,
  getProduct,
  getSellerProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
} = require("../controllers/productController");

module.exports = router;