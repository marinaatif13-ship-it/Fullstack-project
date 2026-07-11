import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

function SellerDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const API = "http://localhost:5000";

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    getSellerProducts();
  }, []);

  // ==========================
  // Get Seller Products
  // ==========================

  const getSellerProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${API}/api/products/seller`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        alert("Failed to load products");
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Delete Product
  // ==========================

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${API}/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts(products.filter((p) => p._id !== id));

      alert("Product deleted successfully");
    } catch (err) {
      console.log(err);
      alert("Delete Failed");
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
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          Seller Dashboard
        </h2>

        <Link
          to="/upload-product"
          className="btn btn-primary"
        >
          <FaPlus className="me-2" />
          Upload Product
        </Link>

      </div>

      {/* Statistics */}

      <div className="row mb-5">

        <div className="col-md-4">

          <div className="card shadow text-center p-4">

            <h5>Total Products</h5>

            <h2 className="text-primary">
              {products.length}
            </h2>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow text-center p-4">

            <h5>Total Revenue</h5>

            <h2 className="text-success">

              $

              {products.reduce(
                (sum, product) =>
                  sum + Number(product.price),
                0
              )}

            </h2>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow text-center p-4">

            <h5>Average Rating</h5>

            <h2 className="text-warning">

              {products.length
                ? (
                    products.reduce(
                      (sum, product) =>
                        sum + (product.rating || 0),
                      0
                    ) / products.length
                  ).toFixed(1)
                : "0.0"}

            </h2>

          </div>

        </div>

      </div>

      {/* Products */}

      <div className="table-responsive">

        <table className="table table-bordered align-middle">

          <thead className="table-dark">

            <tr>

              <th>Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Edit</th>
              <th>Delete</th>

            </tr>

          </thead>

          <tbody>

            {products.length === 0 ? (

              <tr>

                <td colSpan="7" className="text-center py-5">

                  No Products Found

                </td>

              </tr>

            ) : (

              products.map((product) => (

                <tr key={product._id}>

                  <td>

                    <img
                      src={
                        product.image.startsWith("http")
                          ? product.image
                          : `${API}${product.image}`
                      }
                      alt={product.title}
                      width="80"
                      height="80"
                      style={{
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />

                  </td>

                  <td>{product.title}</td>

                  <td>{product.category}</td>

                  <td>${product.price}</td>

                  <td>{product.rating || 0}</td>

                  <td>

                    <Link
                      to={`/edit-product/${product._id}`}
                      className="btn btn-warning"
                    >
                      <FaEdit />
                    </Link>

                  </td>

                  <td>

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        deleteProduct(product._id)
                      }
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default SellerDashboard;