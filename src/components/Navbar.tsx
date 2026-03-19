// src/components/Navbar.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";
import "./Navbar.css";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    showToast("Logged out successfully", "success");
    navigate("/");
    setShowLogoutModal(false);
  };

  return (
    <>
      <div className="navbar">
        <div className="navbar-left">
          <h3 className="navbar-title">Dashboard</h3>
        </div>
        <div className="navbar-right">
          {/* Dark Mode Toggle */}
          <div
            className={`theme-toggle ${isDarkMode ? "active" : ""}`}
            onClick={toggleDarkMode}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <div className="theme-toggle-slider">
              {isDarkMode ? "🌙" : "☀️"}
            </div>
          </div>

          {/* User Profile Dropdown */}
          <div className="navbar-user">
            <div
              className="user-profile-trigger"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="user-avatar">A</div>
              <span className="user-name">Admin User</span>
              <span className="dropdown-arrow">▼</span>
            </div>

            {showDropdown && (
              <>
                <div
                  className="dropdown-overlay"
                  onClick={() => setShowDropdown(false)}
                />
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <div className="user-avatar large">A</div>
                    <div className="user-info">
                      <div className="user-name-large">Admin User</div>
                      <div className="user-email-small">admin@example.com</div>
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={() => {
                    setShowDropdown(false);
                    showToast("Profile page coming soon!", "info");
                  }}>
                    <span>👤</span>
                    <span>My Profile</span>
                  </button>
                  <button className="dropdown-item" onClick={() => {
                    setShowDropdown(false);
                    showToast("Settings page coming soon!", "info");
                  }}>
                    <span>⚙️</span>
                    <span>Settings</span>
                  </button>
                  <div className="dropdown-divider" />
                  <button
                    className="dropdown-item logout"
                    onClick={() => {
                      setShowDropdown(false);
                      setShowLogoutModal(true);
                    }}
                  >
                    <span>🚪</span>
                    <span>Logout</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3 className="modal-title">Confirm Logout</h3>
            <p className="modal-message">
              Are you sure you want to logout from your account?
            </p>
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button className="btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;