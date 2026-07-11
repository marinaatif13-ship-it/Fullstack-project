import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const token = localStorage.getItem("token");

  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    getProduct();
  }, []);

  // ==========================
  // Get Product
  // ==========================
  const getProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );

      setProduct({
        title: res.data.title,
        description: res.data.description,
        price: res.data.price,
        category: res.data.category,
      });
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Handle Change
  // ==========================
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // Update Product
  // ==========================
  const updateProduct = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/products/${id}`,
        product,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product Updated Successfully");

      navigate("/seller-dashboard");

    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-lg-8">

          <div className="card shadow p-4">

            <h2 className="mb-4 text-center">
              Edit Product
            </h2>

            <form onSubmit={updateProduct}>

              <div className="mb-3">
                <label className="form-label">
                  Product Title
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={product.title}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Description
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  name="description"
                  value={product.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Price
                </label>

                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-4">
                <label className="form-label">
                  Category
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="category"
                  value={product.category}
                  onChange={handleChange}
                />
              </div>

              <button
                className="btn btn-success w-100"
                type="submit"
              >
                Save Changes
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditProduct;