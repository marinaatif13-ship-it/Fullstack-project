const Product = require("../models/Product");

// ===============================
// Get All Products
// ===============================
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate(
      "seller",
      "name email"
    );

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Get Single Product
// ===============================
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(
      req.params.id
    ).populate("seller", "name email");

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Get Seller Products
// ===============================
exports.getSellerProducts = async (
  req,
  res
) => {
  try {
    const products = await Product.find({
      seller: req.user.id,
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Create Product
// ===============================
exports.createProduct = async (
  req,
  res
) => {
  try {
    const product = await Product.create({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,

      seller: req.user.id,

      image:
        "http://localhost:5000/uploads/" +
        req.file.filename,

      rating: 5,
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Update Product
// ===============================
exports.updateProduct = async (
  req,
  res
) => {
  try {
    const product =
      await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(product);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Delete Product
// ===============================
exports.deleteProduct = async (
  req,
  res
) => {
  try {
    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Product Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};


exports.getLatestProducts = async (req, res) => {
  try {

    const products = await Product.find()
      .sort({ createdAt: -1 })
      .limit(8);

    res.json(products);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};

exports.getProductById = async (req, res) => {

    const product = await Product.findById(req.params.id)
        .populate("seller", "name email");

    res.json(product);

};


exports.getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ rating: -1 })
      .limit(8);

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};


exports.getTopRatedProducts = async (req, res) => {
  try {

    const products = await Product.find()
      .sort({ rating: -1 })
      .limit(8);

    res.json(products);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};



exports.getBestSellers = async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ sold: -1 })
      .limit(8);

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};


exports.Search = async (req, res) => {
  try {

    const keyword = req.params.keyword;

    const products = await Product.find({
      $or: [
        {
          title: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          category: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    });

    res.json(products);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};





exports.searchProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const products = await Product.find({
      $or: [
        {
          title: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          category: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};