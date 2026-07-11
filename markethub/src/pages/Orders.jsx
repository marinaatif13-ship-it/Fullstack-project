import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    getOrders();
  }, []);

  // ==========================
  // Get Orders
  // ==========================
  const getOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/orders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Cancel Order
  // ==========================
  const cancelOrder = async (id) => {
    try {

      await axios.put(
        `http://localhost:5000/api/orders/${id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order Cancelled Successfully");

      getOrders();

    } catch (err) {

      console.log(err);

      alert("Unable to cancel this order.");

    }
  };

  // ==========================
  // Badge Color
  // ==========================
  const getBadgeColor = (status) => {
    switch (status) {
      case "Pending":
        return "warning";

      case "Paid":
        return "primary";

      case "Shipped":
        return "info";

      case "Delivered":
        return "success";

      case "Cancelled":
        return "danger";

      default:
        return "secondary";
    }
  };

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">
        My Orders
      </h2>

      {orders.length === 0 ? (

        <div className="alert alert-info text-center">
          You don't have any orders yet.
        </div>

      ) : (

        orders.map((order) => (

          <div
            key={order._id}
            className="card shadow mb-5"
          >

            {/* Header */}

            <div className="card-header d-flex justify-content-between align-items-center">

              <div>

                <strong>Order ID</strong>

                <br />

                <small>{order._id}</small>

              </div>

              <span
                className={`badge bg-${getBadgeColor(
                  order.status
                )}`}
              >
                {order.status}
              </span>

            </div>

            {/* Body */}

            <div className="card-body">

              <div className="row">

                <div className="col-md-6">

                  <h5>Shipping Information</h5>

                  <p>
                    <strong>Name:</strong>{" "}
                    {order.shippingAddress?.fullName}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {order.shippingAddress?.phone}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {order.shippingAddress?.address}
                  </p>

                  <p>
                    <strong>City:</strong>{" "}
                    {order.shippingAddress?.city}
                  </p>

                </div>

                <div className="col-md-6">

                  <h5>Order Information</h5>

                  <p>
                    <strong>Payment:</strong>{" "}
                    {order.paymentMethod}
                  </p>

                  <p>
                    <strong>Total:</strong>{" "}
                    <span className="text-success">
                      ${order.totalPrice}
                    </span>
                  </p>

                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </p>

                </div>

              </div>

              <hr />

              <h5 className="mb-3">
                Products
              </h5>

              {order.products.map((item) => (

                <div
                  key={item._id}
                  className="d-flex align-items-center border rounded p-3 mb-3"
                >

                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    width="90"
                    height="90"
                    className="rounded"
                    style={{
                      objectFit: "cover",
                    }}
                  />

                  <div className="ms-3">

                    <h5>
                      {item.product.title}
                    </h5>

                    <p className="mb-1">
                      Price:
                      <strong>
                        {" "}
                        ${item.product.price}
                      </strong>
                    </p>

                    <p className="mb-0">
                      Quantity:
                      <strong>
                        {" "}
                        {item.quantity}
                      </strong>
                    </p>

                  </div>

                </div>

              ))}

              {order.status === "Pending" && (

                <button
                  className="btn btn-danger mt-3"
                  onClick={() =>
                    cancelOrder(order._id)
                  }
                >
                  Cancel Order
                </button>

              )}

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default Orders;