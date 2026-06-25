import React, { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/cars.css";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchCars = async () => {
    const { data } = await axios.get("/api/admin/cars", {
      headers: { Authorization: localStorage.getItem("token") },
    });

    if (data.success) setCars(data.cars || []);
  };

  const toggleCar = async (carId) => {
    const { data } = await axios.post(
      "/api/admin/car/toggle",
      { carId },
      { headers: { Authorization: localStorage.getItem("token") } }
    );

    if (data.success) fetchCars();
  };

  const deleteCar = async (carId) => {
    if (!window.confirm("Delete this car and related bookings?")) return;

    const { data } = await axios.delete(`/api/admin/car/${carId}`, {
      headers: { Authorization: localStorage.getItem("token") },
    });

    if (data.success) fetchCars();
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const filteredCars = cars.filter((car) => {
    const status = car.isAvailable ? "Available" : "Unavailable";

    const matchesSearch =
      car.brand?.toLowerCase().includes(search.toLowerCase()) ||
      car.model?.toLowerCase().includes(search.toLowerCase()) ||
      car.location?.toLowerCase().includes(search.toLowerCase()) ||
      car.owner?.email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "All" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = useMemo(() => {
    return {
      total: cars.length,
      available: cars.filter((car) => car.isAvailable).length,
      unavailable: cars.filter((car) => !car.isAvailable).length,
    };
  }, [cars]);

  return (
    <div className="cars">
      <div className="cars__wrapper">
        <div className="cars__header">
          <div>
            <h2>Fleet Management</h2>
            <p>Manage all cars listed by owners</p>
          </div>
        </div>

        <div className="car-stats">
          <div className="car-stat-card">
            <span>
              <i className="ri-car-line"></i>
            </span>
            <div>
              <h3>{stats.total}</h3>
              <p>Total Cars</p>
            </div>
          </div>

          <div className="car-stat-card">
            <span>
              <i className="ri-checkbox-circle-line"></i>
            </span>
            <div>
              <h3>{stats.available}</h3>
              <p>Available</p>
            </div>
          </div>

          <div className="car-stat-card danger-card">
            <span>
              <i className="ri-close-circle-line"></i>
            </span>
            <div>
              <h3>{stats.unavailable}</h3>
              <p>Unavailable</p>
            </div>
          </div>
        </div>

        <div className="car-list-card">
          <div className="car-list-top">
            <h3>Fleet List</h3>

            <div className="car-tools">
              <div className="car-search">
                <i className="ri-search-line"></i>
                <input
                  type="text"
                  placeholder="Search car, owner, location..."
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
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>
          </div>

          <div className="table-wrapper">
            <table className="car-table">
              <thead>
                <tr>
                  <th>Car</th>
                  <th>Owner</th>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Price / Day</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCars.map((car) => (
                  <tr key={car._id}>
                    <td>
                      <div className="car-info">
                        <div className="car-avatar">
                          <i className="ri-car-line"></i>
                        </div>
                        <strong>
                          {car.brand} {car.model}
                        </strong>
                      </div>
                    </td>
                    <td>{car.owner?.email || "No owner"}</td>
                    <td>{car.category}</td>
                    <td>{car.location}</td>
                    <td>৳ {Number(car.pricePerDay || 0).toLocaleString()}</td>
                    <td>
                      <span
                        className={`status ${
                          car.isAvailable ? "available" : "unavailable"
                        }`}
                      >
                        {car.isAvailable ? "Available" : "Unavailable"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="action-btn edit"
                        onClick={() => toggleCar(car._id)}
                      >
                        <i className="ri-eye-line"></i>
                      </button>

                      <button
                        className="action-btn delete"
                        onClick={() => deleteCar(car._id)}
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredCars.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-message">
                      No cars found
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

export default Cars;