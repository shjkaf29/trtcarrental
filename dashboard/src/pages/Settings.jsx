import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import "../styles/settings.css";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("Profile");
  const [savedMessage, setSavedMessage] = useState("");
  const [error, setError] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "Bangladesh",
    role: "",
  });

  const [notifications, setNotifications] = useState({
    bookingUpdates: true,
    paymentAlerts: true,
    systemAlerts: false,
  });

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get("/api/user/data");

      if (data.success) {
        setProfile({
          name: data.user?.name || "",
          email: data.user?.email || "",
          phone: data.user?.phone || "",
          location: data.user?.location || "Bangladesh",
          role: data.user?.role || "",
        });
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSavedMessage("Profile view updated locally. Database profile update API not added yet.");
  };

  const handleSaveNotifications = (e) => {
    e.preventDefault();
    setSavedMessage("Notification settings updated locally.");
  };

  return (
    <div className="settings">
      <div className="settings__wrapper">
        <div className="settings__header">
          <div>
            <h2>Settings</h2>
            <p>View your TRT Rental admin account settings</p>
          </div>
        </div>

        {error && <div className="success-message">Error: {error}</div>}

        <div className="settings__tabs">
          {["Profile", "Notification"].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "setting__btn active__btn" : "setting__btn"}
              onClick={() => {
                setActiveTab(tab);
                setSavedMessage("");
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {savedMessage && <div className="success-message">{savedMessage}</div>}

        {activeTab === "Profile" && (
          <form className="settings-card" onSubmit={handleSaveProfile}>
            <h3>Profile Details</h3>

            <div className="form__group">
              <div>
                <label>Full Name</label>
                <input type="text" name="name" value={profile.name} readOnly />
              </div>

              <div>
                <label>Email</label>
                <input type="email" name="email" value={profile.email} readOnly />
              </div>
            </div>

            <div className="form__group">
              <div>
                <label>Phone Number</label>
                <input type="text" name="phone" value={profile.phone || "Not added"} readOnly />
              </div>

              <div>
                <label>Location</label>
                <input type="text" name="location" value={profile.location} readOnly />
              </div>
            </div>

            <div className="form__group">
              <div>
                <label>Role</label>
                <input type="text" name="role" value={profile.role} readOnly />
              </div>
            </div>

            <button className="save__btn" type="submit">
              Refresh Profile
            </button>
          </form>
        )}

        {activeTab === "Notification" && (
          <form className="settings-card" onSubmit={handleSaveNotifications}>
            <h3>Notification Settings</h3>

            <label className="check-row">
              <input
                type="checkbox"
                name="bookingUpdates"
                checked={notifications.bookingUpdates}
                onChange={handleNotificationChange}
              />
              Booking updates
            </label>

            <label className="check-row">
              <input
                type="checkbox"
                name="paymentAlerts"
                checked={notifications.paymentAlerts}
                onChange={handleNotificationChange}
              />
              Payment alerts
            </label>

            <label className="check-row">
              <input
                type="checkbox"
                name="systemAlerts"
                checked={notifications.systemAlerts}
                onChange={handleNotificationChange}
              />
              System alerts
            </label>

            <button className="save__btn" type="submit">
              Save Notifications
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Settings;