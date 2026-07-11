import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

function TopRatedProducts() {
  const [products, setProducts] = useState([]);

  const API = "http://localhost:5000";

  useEffect(() => {
    getTopRatedProducts();
  }, []);

  const getTopRatedProducts = async () => {
    try {
      const res = await axios.get(
        `${API}/api/products/top-rated`
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (products.length === 0) return null;

  return (
    <section className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          ⭐ Top Rated Products
        </h2>

        <Link
          to="/products"
          className="btn btn-outline-dark"
        >
          View All
        </Link>

      </div>

      <div className="row">

        {products.map((product) => (

          <div
            className="col-lg-3 col-md-6 mb-4"
            key={product._id}
          >

            <div className="card h-100 shadow-sm">

              <img
                src={
                  product.image.startsWith("http")
                    ? product.image
                    : `${API}${product.image}`
                }
                className="card-img-top"
                alt={product.title}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5>{product.title}</h5>

                <p className="text-muted">
                  {product.category}
                </p>

                <div className="mb-2">

                  <FaStar className="text-warning me-1"/>

                  {product.rating || 0}

                </div>

                <h4 className="text-success">

                  ${product.price}

                </h4>

              </div>

              <div className="card-footer bg-white border-0">

                <Link
                  to={`/product/${product._id}`}
                  className="btn btn-primary w-100"
                >
                  View Product
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TopRatedProducts;