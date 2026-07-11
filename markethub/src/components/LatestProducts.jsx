import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function LatestProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = "http://localhost:5000";

  useEffect(() => {
    getLatestProducts();
  }, []);

  const getLatestProducts = async () => {
    try {
      const res = await axios.get(
        `${API}/api/products/latest`
      );

      setProducts(res.data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <section className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          Latest Products
        </h2>

        <Link
          to="/products"
          className="btn btn-outline-primary"
        >
          View All
        </Link>

      </div>

      <div className="row">

        {products.length === 0 ? (

          <div className="col-12">

            <div className="alert alert-info text-center">
              No Products Found
            </div>

          </div>

        ) : (

          products.map((product) => (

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

                  <h5 className="card-title">
                    {product.title}
                  </h5>

                  <p className="text-muted">
                    {product.category}
                  </p>

                  <h4 className="text-success">
                    ${product.price}
                  </h4>

                </div>

                <div className="card-footer bg-white border-0">

                  <Link
                    to={`/product/${product._id}`}
                    className="btn btn-primary w-100"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </section>
  );
}

export default LatestProducts;