import React, { useEffect, useMemo, useState } from "react";
import axios from "../api/axios";
import "../styles/user-management.css";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get("/api/admin/users");

      if (data.success) {
        setUsers(data.users || []);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  const updateRole = async (userId, role) => {
    try {
      const { data } = await axios.post("/api/admin/user/role", {
        userId,
        role,
      });

      if (data.success) fetchUsers();
      else alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm("Delete this user, owned cars, and related bookings?")) return;

    try {
      const { data } = await axios.delete(`/api/admin/user/${userId}`);

      if (data.success) fetchUsers();
      else alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const name = user.name || "";
    const email = user.email || "";
    const role = user.role || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase()) ||
      role.toLowerCase().includes(search.toLowerCase())
    );
  });

  const stats = useMemo(() => {
    return {
      total: users.length,
      admins: users.filter((user) => user.role === "admin").length,
      owners: users.filter((user) => user.role === "owner").length,
      customers: users.filter((user) => user.role === "user").length,
    };
  }, [users]);

  return (
    <div className="user-management">
      <div className="user-management__wrapper">
        <div className="user-management__header">
          <div>
            <h2>User Management</h2>
            <p>Manage TRT Car Rental customers, owners, and admins</p>
          </div>
        </div>

        {error && <div className="empty-message">Error: {error}</div>}

        <div className="user-stats">
          <div className="user-stat-card">
            <span>
              <i className="ri-user-line"></i>
            </span>
            <div>
              <h3>{stats.total}</h3>
              <p>Total Users</p>
            </div>
          </div>

          <div className="user-stat-card">
            <span>
              <i className="ri-admin-line"></i>
            </span>
            <div>
              <h3>{stats.admins}</h3>
              <p>Admins</p>
            </div>
          </div>

          <div className="user-stat-card">
            <span>
              <i className="ri-user-star-line"></i>
            </span>
            <div>
              <h3>{stats.owners}</h3>
              <p>Owners</p>
            </div>
          </div>

          <div className="user-stat-card danger-card">
            <span>
              <i className="ri-user-follow-line"></i>
            </span>
            <div>
              <h3>{stats.customers}</h3>
              <p>Customers</p>
            </div>
          </div>
        </div>

        <div className="user-list-card">
          <div className="user-list-top">
            <h3>User List</h3>

            <div className="user-search">
              <i className="ri-search-line"></i>
              <input
                type="text"
                placeholder="Search user, email, role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="table-wrapper">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">
                          {(user.name || "U").charAt(0)}
                        </div>
                        <strong>{user.name || "Unknown"}</strong>
                      </div>
                    </td>

                    <td>{user.email}</td>
                    <td>{user.phone || "Not added"}</td>

                    <td>
                      <select
                        value={user.role}
                        onChange={(e) => updateRole(user._id, e.target.value)}
                      >
                        <option value="user">User</option>
                        <option value="owner">Owner</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    <td>{user.createdAt?.split("T")[0] || "N/A"}</td>

                    <td>
                      <button
                        className="action-btn delete"
                        onClick={() => deleteUser(user._id)}
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-message">
                      No users found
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

export default UserManagement;