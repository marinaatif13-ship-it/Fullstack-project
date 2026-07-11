import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UploadProduct() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });

  const [image, setImage] = useState(null);

  // ==========================
  // Handle Input Change
  // ==========================
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // Handle Image
  // ==========================
  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  // ==========================
  // Upload Product
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("title", product.title);
      formData.append("description", product.description);
      formData.append("price", product.price);
      formData.append("category", product.category);
      formData.append("image", image);

      await axios.post(
        "http://localhost:5000/api/products",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Product Uploaded Successfully");

      navigate("/products");

    } catch (err) {
      console.log(err);
      alert("Upload Failed");
    }
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-lg-8">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Upload Product
            </h2>

            <form onSubmit={handleSubmit}>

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
                  required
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
                  required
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
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Category
                </label>

                <select
                  className="form-select"
                  name="category"
                  value={product.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select Category
                  </option>

                  <option value="Templates">
                    Templates
                  </option>

                  <option value="UI Kits">
                    UI Kits
                  </option>

                  <option value="Logos">
                    Logos
                  </option>

                  <option value="E-books">
                    E-books
                  </option>

                </select>
              </div>

              <div className="mb-4">
                <label className="form-label">
                  Product Image
                </label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImage}
                  required
                />
              </div>

              <button
                className="btn btn-primary w-100"
                type="submit"
              >
                Upload Product
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default UploadProduct;