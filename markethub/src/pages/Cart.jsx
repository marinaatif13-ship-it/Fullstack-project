import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  useEffect(() => {
    getCart();
  }, []);

  // ==========================
  // Get Cart
  // ==========================
  const getCart = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCart(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Increase Quantity
  // ==========================
  const increaseQuantity = async (id) => {
    try {

      await axios.put(
        `http://localhost:5000/api/cart/increase/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      getCart();

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Decrease Quantity
  // ==========================
  const decreaseQuantity = async (id) => {
    try {

      await axios.put(
        `http://localhost:5000/api/cart/decrease/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      getCart();

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Remove Item
  // ==========================
  const removeItem = async (id) => {
    try {

      await axios.delete(
        `http://localhost:5000/api/cart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      getCart();

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Clear Cart
  // ==========================
  const clearCart = async () => {
    try {

      await axios.delete(
        "http://localhost:5000/api/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCart([]);

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Total Price
  // ==========================
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (

        <div className="alert alert-warning text-center">
          Your Cart Is Empty
        </div>

      ) : (

        <>
          {cart.map((item) => (

            <div
              className="card shadow mb-4"
              key={item._id}
            >

              <div className="row g-0">

                <div className="col-md-3">

                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="img-fluid rounded-start"
                    style={{
                      height: "220px",
                      width: "100%",
                      objectFit: "cover",
                    }}
                  />

                </div>

                <div className="col-md-9">

                  <div className="card-body">

                    <h4>{item.product.title}</h4>

                    <p className="text-muted">
                      {item.product.description}
                    </p>

                    <h5 className="text-success">
                      ${item.product.price}
                    </h5>

                    <div className="d-flex align-items-center mt-3">

                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          decreaseQuantity(item._id)
                        }
                      >
                        <FaMinus />
                      </button>

                      <span className="mx-3 fs-5">
                        {item.quantity}
                      </span>

                      <button
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          increaseQuantity(item._id)
                        }
                      >
                        <FaPlus />
                      </button>

                    </div>

                    <button
                      className="btn btn-danger mt-4"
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

          ))}

          <div className="card shadow">

            <div className="card-body">

              <h3 className="mb-4">
                Total :
                <span className="text-success">
                  {" "}
                  ${totalPrice}
                </span>
              </h3>

              <div className="d-flex gap-3">

                <button
                  className="btn btn-danger"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>

                <button
                  className="btn btn-success"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed To Checkout
                </button>

              </div>

            </div>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;