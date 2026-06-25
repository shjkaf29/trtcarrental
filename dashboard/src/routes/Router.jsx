import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Cars from "../pages/Cars";
import Bookings from "../pages/Bookings";
import UserManagement from "../pages/UserManagement";
import Payments from "../pages/Payments"; // ✅ NEW
import Settings from "../pages/Settings";
import Reports from "../pages/Reports";
import Login from "../pages/Login";

const Router = () => {
  return (
    <Routes>
      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/dashboard" />} />

      {/* Main pages */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/cars" element={<Cars />} /> 
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/users" element={<UserManagement />} />
      <Route path="/payments" element={<Payments />} /> {/* ✅ NEW */}
      <Route path="/settings" element={<Settings />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/login" element={<Login />} />

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default Router;