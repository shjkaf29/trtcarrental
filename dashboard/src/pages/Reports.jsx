import React, { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/reports.css";

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const fetchReports = async () => {
    const { data } = await axios.get("/api/admin/dashboard");
    if (data.success) setStats(data.stats);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (!stats) return <div className="reports">Loading reports...</div>;

  const reports = [
    {
      id: 1,
      title: "Total Revenue Report",
      type: "Revenue",
      period: "All Time",
      amount: stats.totalRevenue,
      status: "Completed",
      date: new Date().toISOString().split("T")[0],
    },
    {
      id: 2,
      title: "Fleet Report",
      type: "Fleet",
      period: "All Time",
      amount: stats.totalCars,
      status: "Completed",
      date: new Date().toISOString().split("T")[0],
    },
    {
      id: 3,
      title: "Booking Report",
      type: "Booking",
      period: "All Time",
      amount: stats.totalBookings,
      status: "Completed",
      date: new Date().toISOString().split("T")[0],
    },
    {
      id: 4,
      title: "Customer Report",
      type: "Customer",
      period: "All Time",
      amount: stats.totalCustomers,
      status: "Completed",
      date: new Date().toISOString().split("T")[0],
    },
  ];

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(search.toLowerCase()) ||
      report.type.toLowerCase().includes(search.toLowerCase());

    const matchesType = typeFilter === "All" || report.type === typeFilter;

    return matchesSearch && matchesType;
  });

  const reportStats = useMemo(() => {
    return {
      total: reports.length,
      revenue: reports.filter((item) => item.type === "Revenue").length,
      fleet: reports.filter((item) => item.type === "Fleet").length,
      totalAmount: stats.totalRevenue,
    };
  }, [stats]);

  return (
    <div className="reports">
      <div className="reports__wrapper">
        <div className="reports__header">
          <div>
            <h2>Reports & Analytics</h2>
            <p>Live reports from MongoDB bookings, cars, users, and revenue</p>
          </div>
        </div>

        <div className="report-stats">
          <div className="report-stat-card">
            <span><i className="ri-file-chart-line"></i></span>
            <div>
              <h3>{reportStats.total}</h3>
              <p>Total Reports</p>
            </div>
          </div>

          <div className="report-stat-card">
            <span><i className="ri-money-dollar-circle-line"></i></span>
            <div>
              <h3>{reportStats.revenue}</h3>
              <p>Revenue Reports</p>
            </div>
          </div>

          <div className="report-stat-card">
            <span><i className="ri-car-line"></i></span>
            <div>
              <h3>{reportStats.fleet}</h3>
              <p>Fleet Reports</p>
            </div>
          </div>

          <div className="report-stat-card danger-card">
            <span><i className="ri-wallet-3-line"></i></span>
            <div>
              <h3>৳ {Number(reportStats.totalAmount || 0).toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="report-list-card">
          <div className="report-list-top">
            <h3>Report List</h3>

            <div className="report-tools">
              <div className="report-search">
                <i className="ri-search-line"></i>
                <input
                  type="text"
                  placeholder="Search report..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="type-filter"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="All">All Types</option>
                <option value="Revenue">Revenue</option>
                <option value="Booking">Booking</option>
                <option value="Fleet">Fleet</option>
                <option value="Customer">Customer</option>
              </select>
            </div>
          </div>

          <div className="table-wrapper">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Period</th>
                  <th>Value</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredReports.map((report) => (
                  <tr key={report.id}>
                    <td>{report.title}</td>
                    <td><span className="type-badge">{report.type}</span></td>
                    <td>{report.period}</td>
                    <td>
                      {report.type === "Revenue"
                        ? `৳ ${Number(report.amount || 0).toLocaleString()}`
                        : report.amount}
                    </td>
                    <td>
                      <span className={`status ${report.status.toLowerCase()}`}>
                        {report.status}
                      </span>
                    </td>
                    <td>{report.date}</td>
                  </tr>
                ))}

                {filteredReports.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-message">
                      No reports found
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

export default Reports;