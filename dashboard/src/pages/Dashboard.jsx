import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      const { data } = await axios.get("/api/admin/dashboard");

      if (data.success) {
        setStats(data.stats);
      } else {
        setError(data.message || "Failed to load dashboard");
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (error) {
    return <div className="dashboard">Error: {error}</div>;
  }

  if (!stats) {
    return <div className="dashboard">Loading dashboard...</div>;
  }

  const cards = [
    {
      title: "Total Cars",
      value: stats.totalCars,
      icon: "ri-car-line",
      trend: `${stats.availableCars} available`,
    },
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: "ri-calendar-check-line",
      trend: `${stats.pendingBookings} pending`,
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "ri-user-line",
      trend: `${stats.totalOwners} owners`,
    },
    {
      title: "Revenue",
      value: `৳ ${Number(stats.totalRevenue || 0).toLocaleString()}`,
      icon: "ri-money-dollar-circle-line",
      trend: `${stats.paidBookings} paid bookings`,
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard__wrapper">
        <div className="dashboard__header">
          <div>
            <h2>TRT Car Rental Admin Dashboard</h2>
            <p>Live overview of fleet, bookings, users, and payments</p>
          </div>
        </div>

        <div className="dashboard__cards">
          {cards.map((item, index) => (
            <div className="dashboard-card" key={index}>
              <div className="dashboard-card__icon">
                <i className={item.icon}></i>
              </div>
              <div>
                <p>{item.title}</p>
                <h3>{item.value}</h3>
                <span>{item.trend}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid bottom-grid">
          <div className="dashboard-panel">
            <div className="panel-header">
              <h3>Recent Bookings</h3>
              <span>Latest reservations</span>
            </div>

            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Car</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {stats.recentBookings?.map((booking) => (
                    <tr key={booking._id}>
                      <td>{booking._id.slice(-6)}</td>
                      <td>{booking.user?.name || "Unknown"}</td>
                      <td>
                        {booking.car?.brand} {booking.car?.model}
                      </td>
                      <td>{booking.createdAt?.split("T")[0]}</td>
                      <td>
                        <span className={`status ${booking.status}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td>৳ {Number(booking.price || 0).toLocaleString()}</td>
                    </tr>
                  ))}

                  {stats.recentBookings?.length === 0 && (
                    <tr>
                      <td colSpan="6" className="empty-message">
                        No bookings found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-header">
              <h3>Platform Summary</h3>
              <span>Users and payments</span>
            </div>

            <div className="payment-summary">
              <div>
                <p>Customers</p>
                <h3>{stats.totalCustomers}</h3>
              </div>
              <div>
                <p>Owners</p>
                <h3>{stats.totalOwners}</h3>
              </div>
              <div>
                <p>Paid Bookings</p>
                <h3>{stats.paidBookings}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;