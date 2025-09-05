import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Settings } from "lucide-react";
import UserManagement from "../admin/UserManagement";
import "./Dashboard_CSS/DashboardAdmin.css"; // Import CSS file

function DashboardAdmin({ user }) {
  const [activeMenu, setActiveMenu] = useState("analytics");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password changed successfully!");
    setPassword("");
    setConfirmPassword("");
    setShowPasswordForm(false);
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="sidebar-title">{user.name || "Admin"}</h2>
        <p className="sidebar-role">Role: {user.role}</p>

        <nav className="sidebar-nav">
          <button
            onClick={() => setActiveMenu("analytics")}
            className={`nav-btn ${activeMenu === "analytics" ? "active" : ""}`}
          >
            📊 Analytics
          </button>
          <button
            onClick={() => setActiveMenu("sales")}
            className={`nav-btn ${activeMenu === "sales" ? "active" : ""}`}
          >
            💰 Total Sales
          </button>
          <button
            onClick={() => setActiveMenu("users")}
            className={`nav-btn ${activeMenu === "users" ? "active" : ""}`}
          >
            👥 User Management
          </button>
          <button
            onClick={() => setActiveMenu("products")}
            className={`nav-btn ${activeMenu === "products" ? "active" : ""}`}
          >
            🥇 Best Selling Products
          </button>
        </nav>

        {/* Bottom Buttons */}
        <div className="sidebar-bottom">
          <button
            onClick={() => setShowPasswordForm(!showPasswordForm)}
            className="settings-btn"
            title="Change Password"
          >
            <Settings size={20} color="#fff" />
            Settings
          </button>

          {showPasswordForm && (
            <form onSubmit={handlePasswordChange} className="password-form">
              <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input-field"
                required
              />
              <button type="submit" className="submit-btn">
                Change
              </button>
            </form>
          )}

          <button onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Welcome, {user.name || "Admin"} 👋</h1>
        <p>Manage everything here.</p>

        {activeMenu === "analytics" && <h2>📊 Analytics Dashboard</h2>}
        {activeMenu === "sales" && <h2>💰 Total Sales Overview</h2>}
        {activeMenu === "users" && <UserManagement />}
        {activeMenu === "products" && <h2>🥇 Best Selling Products</h2>}
      </div>
    </div>
  );
}

export default DashboardAdmin;
