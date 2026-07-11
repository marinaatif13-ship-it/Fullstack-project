import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaStore,
  FaTag,
  FaDollarSign,
} from "react-icons/fa";
import ProductReviews from "../components/ProductReviews";
import { Helmet } from "react-helmet-async";
function ProductDetails() {



<Helmet>

<title>{product.title} | MarketHub</title>

<meta
name="description"
content={product.description}
/>

</Helmet>



  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const API = "http://localhost:5000";

  useEffect(() => {
    getProduct();
  }, [id]);

  // ==========================
  // Get Product
  // ==========================

  const getProduct = async () => {
    try {
      const res = await axios.get(
        `${API}/api/products/${id}`
      );

      setProduct(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Add To Cart
  // ==========================

  const addToCart = async () => {
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await axios.post(
        `${API}/api/cart`,
        {
          productId: product._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product added to cart");
    } catch (err) {
      console.log(err);
      alert("Failed to add product to cart");
    }
  };

  // ==========================
  // Add To Wishlist
  // ==========================

  const addToWishlist = async () => {
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await axios.post(
        `${API}/api/wishlist`,
        {
          productId: product._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product added to wishlist");
    } catch (err) {
      console.log(err);
      alert("Failed to add product to wishlist");
    }
  };

  // ==========================

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Product Not Found</h2>

        <Link
          to="/products"
          className="btn btn-primary mt-3"
        >
          Back To Products
        </Link>
      </div>
    );
  }

  return (




    
    <div className="container py-5">

      <div className="row g-5">

        {/* Product Image */}

        <div className="col-lg-6">

          <img
            src={
              product.image?.startsWith("http")
                ? product.image
                : `${API}${product.image}`
            }
            alt={product.title}
            className="img-fluid rounded shadow"
            style={{
              width: "100%",
              height: "550px",
              objectFit: "cover",
            }}
          />

        </div>

        {/* Product Info */}

        <div className="col-lg-6">

          <span className="badge bg-primary mb-3">

            {product.category}

          </span>

          <h1 className="fw-bold">

            {product.title}

          </h1>

          <div className="d-flex align-items-center mb-3">

            <FaStar className="text-warning me-2" />

            <strong>

              {product.rating || 0}

            </strong>

          </div>

          <h2 className="text-success mb-4">

            <FaDollarSign className="me-1" />

            {product.price}

          </h2>

          <p className="text-secondary">

            {product.description}

          </p>

          <hr />

          <div className="mb-3">

            <h5>

              <FaStore className="me-2 text-primary" />

              Seller

            </h5>

            <p>

              {product.seller?.name || "Unknown Seller"}

            </p>

          </div>

          <div className="mb-4">

            <h5>

              <FaTag className="me-2 text-primary" />

              Category

            </h5>

            <p>

              {product.category}

            </p>

          </div>

          <button
            className="btn btn-primary me-3"
            onClick={addToCart}
          >
            <FaShoppingCart className="me-2" />
            Add To Cart
          </button>

          <button
            className="btn btn-outline-danger"
            onClick={addToWishlist}
          >
            <FaHeart className="me-2" />
            Wishlist
          </button>

          <div className="mt-4">

            <Link
              to="/products"
              className="btn btn-link"
            >
              ← Back To Products
            </Link>

          </div>

        </div>

      </div>

      {/* Reviews */}

      <hr className="my-5" />

      <ProductReviews
        productId={product._id}
      />

    </div>
  );
}

export default ProductDetails;