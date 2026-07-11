import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaFire } from "react-icons/fa";

function BestSellers() {
  const [products, setProducts] = useState([]);

  const API = "http://localhost:5000";

  useEffect(() => {
    getBestSellers();
  }, []);

  const getBestSellers = async () => {
    try {
      const res = await axios.get(
        `${API}/api/products/best-sellers`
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

        <h2 className="fw-bold text-danger">
          <FaFire className="me-2" />
          Best Sellers
        </h2>

        <Link
          to="/products"
          className="btn btn-outline-danger"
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
                alt={product.title}
                className="card-img-top"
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

                <h4 className="text-success">
                  ${product.price}
                </h4>

                <small className="text-danger">
                  Sold: {product.sold || 0}
                </small>

              </div>

              <div className="card-footer bg-white border-0">

                <Link
                  to={`/product/${product._id}`}
                  className="btn btn-danger w-100"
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

export default BestSellers;