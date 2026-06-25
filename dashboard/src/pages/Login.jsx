import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await axios.post("/api/user/login", form);

      if (!data.success) {
        setError(data.message);
        return;
      }

      if (data.user.role !== "admin") {
        setError("Only admin can access this panel");
        return;
      }

      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <div style={{ padding: "80px", maxWidth: "420px", margin: "auto" }}>
      <h2>Admin Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Admin email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        />

        <button style={{ width: "100%", padding: "12px" }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;