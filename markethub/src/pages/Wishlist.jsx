import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaShoppingCart } from "react-icons/fa";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    getWishlist();
  }, []);

  // ==========================
  // Get Wishlist
  // ==========================
  const getWishlist = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/wishlist",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWishlist(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Remove Wishlist
  // ==========================
  const removeItem = async (id) => {
    try {

      await axios.delete(
        `http://localhost:5000/api/wishlist/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      getWishlist();

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Add To Cart
  // ==========================
  const addToCart = async (productId) => {
    try {

      await axios.post(
        "http://localhost:5000/api/cart",
        {
          productId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Added To Cart");

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">
        My Wishlist
      </h2>

      {wishlist.length === 0 ? (
        <h4>Your Wishlist Is Empty</h4>
      ) : (

        wishlist.map((item) => (

          <div
            className="card mb-3 shadow"
            key={item._id}
          >

            <div className="row g-0">

              <div className="col-md-3">

                <img
                  src={item.product.image}
                  className="img-fluid rounded-start"
                  alt=""
                />

              </div>

              <div className="col-md-9">

                <div className="card-body">

                  <h4>
                    {item.product.title}
                  </h4>

                  <p>
                    {item.product.description}
                  </p>

                  <h5 className="text-success">
                    ${item.product.price}
                  </h5>

                  <button
                    className="btn btn-primary me-3"
                    onClick={() =>
                      addToCart(item.product._id)
                    }
                  >
                    <FaShoppingCart className="me-2" />
                    Add To Cart
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      removeItem(item._id)
                    }
                  >
                    <FaTrash className="me-2" />
                    Remove
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default Wishlist;