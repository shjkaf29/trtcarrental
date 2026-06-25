import React, { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/payments.css";

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState("");

  const fetchPayments = async () => {
    try {
      const { data } = await axios.get("/api/admin/bookings");

      if (data.success) {
        setPayments(data.bookings || []);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const filteredPayments = payments.filter((payment) => {
    const customerName = payment.user?.name || "";
    const bookingId = payment._id || "";
    const carName = `${payment.car?.brand || ""} ${payment.car?.model || ""}`;
    const paymentStatus = payment.paymentStatus || "unpaid";

    const matchesSearch =
      customerName.toLowerCase().includes(search.toLowerCase()) ||
      bookingId.toLowerCase().includes(search.toLowerCase()) ||
      carName.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || paymentStatus === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const stats = useMemo(() => {
    return {
      total: payments.length,
      paid: payments.filter((item) => item.paymentStatus === "paid").length,
      pending: payments.filter(
        (item) => !item.paymentStatus || item.paymentStatus === "unpaid"
      ).length,
      failed: payments.filter((item) => item.paymentStatus === "failed").length,
      revenue: payments
        .filter((item) => item.paymentStatus === "paid")
        .reduce((total, item) => total + Number(item.price || 0), 0),
    };
  }, [payments]);

  return (
    <div className="payments">
      <div className="payments__wrapper">
        <div className="payments__header">
          <div>
            <h2>Payment Management</h2>
            <p>View TRT Car Rental payment records and revenue</p>
          </div>
        </div>

        {error && <p className="empty-message">Error: {error}</p>}

        <div className="payment-stats">
          <div className="payment-stat-card">
            <span>
              <i className="ri-wallet-3-line"></i>
            </span>
            <div>
              <h3>{stats.total}</h3>
              <p>Total Payments</p>
            </div>
          </div>

          <div className="payment-stat-card">
            <span>
              <i className="ri-checkbox-circle-line"></i>
            </span>
            <div>
              <h3>{stats.paid}</h3>
              <p>Paid</p>
            </div>
          </div>

          <div className="payment-stat-card">
            <span>
              <i className="ri-time-line"></i>
            </span>
            <div>
              <h3>{stats.pending}</h3>
              <p>Unpaid</p>
            </div>
          </div>

          <div className="payment-stat-card danger-card">
            <span>
              <i className="ri-money-dollar-circle-line"></i>
            </span>
            <div>
              <h3>৳ {Number(stats.revenue || 0).toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="payment-list-card">
          <div className="payment-list-top">
            <h3>Payment List</h3>

            <div className="payment-tools">
              <div className="payment-search">
                <i className="ri-search-line"></i>
                <input
                  type="text"
                  placeholder="Search customer, booking, car..."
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
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
                <option value="failed">Failed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="table-wrapper">
            <table className="payment-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Booking ID</th>
                  <th>Car</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment._id}>
                    <td>{payment.user?.name || "Unknown"}</td>
                    <td>{payment._id?.slice(-8)}</td>
                    <td>
                      {payment.car?.brand} {payment.car?.model}
                    </td>
                    <td>৳ {Number(payment.price || 0).toLocaleString()}</td>
                    <td>
                      <span className="method-badge">
                        {payment.paymentMethod || "SSLCommerz"}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`status ${
                          payment.paymentStatus || "unpaid"
                        }`}
                      >
                        {payment.paymentStatus || "unpaid"}
                      </span>
                    </td>
                    <td>{payment.createdAt?.split("T")[0]}</td>
                  </tr>
                ))}

                {filteredPayments.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-message">
                      No payments found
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

export default Payments;