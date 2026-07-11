import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "Cash",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/orders",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order Placed Successfully");

      navigate("/orders");

    } catch (err) {

      console.log(err);

      alert("Checkout Failed");

    }

  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-lg-7">

          <div className="card shadow p-4">

            <h2 className="mb-4 text-center">
              Checkout
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label>Full Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-3">

                <label>Phone</label>

                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-3">

                <label>Address</label>

                <input
                  type="text"
                  className="form-control"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-3">

                <label>City</label>

                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-4">

                <label>Payment Method</label>

                <select
                  className="form-select"
                  name="paymentMethod"
                  value={form.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="Cash">
                    Cash On Delivery
                  </option>

                  <option value="Card">
                    Credit Card
                  </option>

                </select>

              </div>

              <button
                className="btn btn-success w-100"
                type="submit"
              >
                Place Order
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;