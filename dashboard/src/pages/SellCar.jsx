import React, { useEffect, useState } from "react";
import "../styles/sell-car.css";
import TrackingChart from "../charts/TrackingChart";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import axios from "../api/axios";

const SellCar = () => {
  const [cars, setCars] = useState([]);

  const fetchCars = async () => {
    const { data } = await axios.get("/api/admin/cars");
    if (data.success) setCars(data.cars || []);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const totalCars = cars.length;
  const availableCars = cars.filter((car) => car.isAvailable).length;
  const unavailableCars = totalCars - availableCars;

  const availablePercent =
    totalCars > 0 ? Math.round((availableCars / totalCars) * 100) : 0;

  const unavailablePercent =
    totalCars > 0 ? Math.round((unavailableCars / totalCars) * 100) : 0;

  return (
    <div className="sell__car">
      <div className="sell__car-wrapper">
        <h2 className="sell__car-title">Fleet Analytics</h2>

        <div className="sell__car-top">
          <div className="sell__car-img">
            <h2>Total Cars: {totalCars}</h2>
            <div style={{ fontSize: "80px", textAlign: "center" }}>
              <i className="ri-car-line"></i>
            </div>
          </div>

          <div className="tracking__history">
            <h3>Fleet Tracking Overview</h3>
            <TrackingChart />
          </div>
        </div>

        <div className="offer__wrapper">
          <div className="offer__top">
            <h2 className="sell__car-title">Fleet Status</h2>
          </div>

          <div className="offer__list">
            <div className="offer__item">
              <div className="box__01">
                <h3 className="client__name">Available Cars</h3>
                <h6 className="avg__price">
                  {availableCars} <span>cars available</span>
                </h6>
                <h6 className="market__price">
                  Total fleet: {totalCars} cars
                </h6>
              </div>

              <div className="circle__wrapper">
                <div className="box__02">
                  <CircularProgressbar
                    value={availablePercent}
                    text={`${availablePercent}%`}
                    styles={buildStyles({
                      pathColor: "#01d293",
                      textColor: "#fff",
                      trailColor: "#0b0c28",
                      textSize: "18px",
                    })}
                  />
                </div>
                <h4>Availability</h4>
              </div>

              <div className="box__03">
                <span className="model__spend-icon">
                  <i className="ri-car-line"></i>
                </span>
                <h6 className="spend__amount">{availableCars}</h6>
                <p className="spend__title">Available</p>
              </div>

              <div className="box__04">
                <span className="model__spend-icon">
                  <i className="ri-close-circle-line"></i>
                </span>
                <h6 className="spend__amount">{unavailableCars}</h6>
                <p className="spend__title">Unavailable</p>
              </div>

              <div className="box__05">
                <span className="model__spend-icon">
                  <i className="ri-bar-chart-line"></i>
                </span>
                <h6 className="spend__amount">{unavailablePercent}%</h6>
                <p className="spend__title">Unavailable Rate</p>
              </div>
            </div>

            {cars.slice(0, 5).map((car) => (
              <div className="offer__item" key={car._id}>
                <div className="box__01">
                  <h3 className="client__name">
                    {car.brand} {car.model}
                  </h3>
                  <h6 className="avg__price">
                    ৳ {Number(car.pricePerDay || 0).toLocaleString()}
                    <span> per day</span>
                  </h6>
                  <h6 className="market__price">
                    Owner: {car.owner?.email || "Unknown"}
                  </h6>
                </div>

                <div className="box__03">
                  <span className="model__spend-icon">
                    <i className="ri-map-pin-line"></i>
                  </span>
                  <h6 className="spend__amount">{car.location}</h6>
                  <p className="spend__title">Location</p>
                </div>

                <div className="box__04">
                  <span className="model__spend-icon">
                    <i className="ri-car-line"></i>
                  </span>
                  <h6 className="spend__amount">{car.category}</h6>
                  <p className="spend__title">Category</p>
                </div>

                <div className="box__05">
                  <span className="model__spend-icon">
                    <i className="ri-checkbox-circle-line"></i>
                  </span>
                  <h6 className="spend__amount">
                    {car.isAvailable ? "Available" : "Unavailable"}
                  </h6>
                  <p className="spend__title">Status</p>
                </div>
              </div>
            ))}

            {cars.length === 0 && (
              <p className="empty-message">No cars found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellCar;