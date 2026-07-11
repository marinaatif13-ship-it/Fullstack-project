import { useEffect, useState } from "react";
import axios from "axios";
import API from "../api";
function AdminDashboard() {

  const [stats, setStats] = useState({});

  const token = localStorage.getItem("token");

  useEffect(() => {
    getStats();
  }, []);

  const getStats = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="container py-5">

      <h2 className="mb-5">
        Admin Dashboard
      </h2>

      <div className="row">

        <div className="col-md-3">

          <div className="card shadow text-center p-4">

            <h5>Total Users</h5>

            <h2 className="text-primary">

              {stats.totalUsers || 0}

            </h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow text-center p-4">

            <h5>Total Products</h5>

            <h2 className="text-success">

              {stats.totalProducts || 0}

            </h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow text-center p-4">

            <h5>Total Orders</h5>

            <h2 className="text-warning">

              {stats.totalOrders || 0}

            </h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow text-center p-4">

            <h5>Total Revenue</h5>

            <h2 className="text-danger">

              ${stats.totalRevenue || 0}

            </h2>

          </div>

        </div>

      </div>

    </div>

  );
}

export default AdminDashboard;