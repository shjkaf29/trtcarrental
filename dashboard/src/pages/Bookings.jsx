import React, { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/bookings.css";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchBookings = async () => {
    const { data } = await axios.get("/api/admin/bookings", {
      headers: { Authorization: localStorage.getItem("token") },
    });

    if (data.success) setBookings(data.bookings || []);
  };

  const updateStatus = async (bookingId, status) => {
    const { data } = await axios.post(
      "/api/admin/booking/status",
      { bookingId, status },
      { headers: { Authorization: localStorage.getItem("token") } }
    );

    if (data.success) fetchBookings();
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filteredBookings = bookings.filter((booking) => {
    const customer = booking.user?.name || "";
    const car = `${booking.car?.brand || ""} ${booking.car?.model || ""}`;

    const matchesSearch =
      customer.toLowerCase().includes(search.toLowerCase()) ||
      car.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || booking.status === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      confirmed: bookings.filter((item) => item.status === "confirmed").length,
      pending: bookings.filter((item) => item.status === "pending").length,
      cancelled: bookings.filter((item) => item.status === "cancelled").length,
    };
  }, [bookings]);

  return (
    <div className="bookings">
      <div className="booking__wrapper">
        <div className="booking__header">
          <div>
            <h2>Booking Management</h2>
            <p>Manage all customer reservations and booking status</p>
          </div>
        </div>

        <div className="booking-stats">
          <div className="booking-stat-card">
            <span>
              <i className="ri-calendar-check-line"></i>
            </span>
            <div>
              <h3>{stats.total}</h3>
              <p>Total Bookings</p>
            </div>
          </div>

          <div className="booking-stat-card">
            <span>
              <i className="ri-checkbox-circle-line"></i>
            </span>
            <div>
              <h3>{stats.confirmed}</h3>
              <p>Confirmed</p>
            </div>
          </div>

          <div className="booking-stat-card">
            <span>
              <i className="ri-time-line"></i>
            </span>
            <div>
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>
          </div>

          <div className="booking-stat-card danger-card">
            <span>
              <i className="ri-close-circle-line"></i>
            </span>
            <div>
              <h3>{stats.cancelled}</h3>
              <p>Cancelled</p>
            </div>
          </div>
        </div>

        <div className="booking-list-card">
          <div className="booking-list-top">
            <h3>Booking List</h3>

            <div className="booking-tools">
              <div className="booking-search">
                <i className="ri-search-line"></i>
                <input
                  type="text"
                  placeholder="Search customer or car..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="table-wrapper">
            <table className="booking-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Car</th>
                  <th>Pickup</th>
                  <th>Return</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>{booking.user?.name || "Unknown"}</td>
                    <td>
                      {booking.car?.brand} {booking.car?.model}
                    </td>
                    <td>{booking.pickupDate?.split("T")[0]}</td>
                    <td>{booking.returnDate?.split("T")[0]}</td>
                    <td>৳ {Number(booking.price || 0).toLocaleString()}</td>
                    <td>
                      <span className={`status ${booking.status}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      <span className={`payment ${booking.paymentStatus}`}>
                        {booking.paymentStatus || "unpaid"}
                      </span>
                    </td>
                    <td>
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          updateStatus(booking._id, e.target.value)
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {filteredBookings.length === 0 && (
                  <tr>
                    <td colSpan="8" className="empty-message">
                      No bookings found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bookings;