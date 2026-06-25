import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const navLinks = [
  { path: "/dashboard", icon: "ri-dashboard-line", display: "Dashboard" },
  { path: "/cars", icon: "ri-car-line", display: "Fleet Management" },
  { path: "/bookings", icon: "ri-calendar-check-line", display: "Bookings" },
  { path: "/users", icon: "ri-user-settings-line", display: "User Management" },
  { path: "/payments", icon: "ri-money-dollar-circle-line", display: "Payments" },
  // { path: "/reports", icon: "ri-bar-chart-line", display: "Reports" },
  { path: "/settings", icon: "ri-settings-3-line", display: "Settings" },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <div className="sidebar__top">
        <h2>
          <span>
            <i className="ri-car-line"></i>
          </span>
          TRT Rental
        </h2>
      </div>

      <div className="sidebar__content">
        <div className="menu">
          <ul className="nav__list">
            {navLinks.map((item, index) => (
              <li className="nav__item" key={index}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "nav__link nav__active" : "nav__link"
                  }
                >
                  <i className={item.icon}></i>
                  <span>{item.display}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar__bottom">
          <span onClick={handleLogout}>
            <i className="ri-logout-circle-r-line"></i>
            Logout
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;