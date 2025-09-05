import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Settings } from "lucide-react";
import "./Dashboard_CSS/DashboardCook.css"; // Import CSS file

function DashboardCook({ user }) {
  const [activeMenu, setActiveMenu] = useState("orders");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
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
        {/* User Info */}
        <h2 className="sidebar-title">{user.name || "Cook"}</h2>
        <p className="sidebar-role">Role: {user.role}</p>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <button
            onClick={() => setActiveMenu("orders")}
            className={`nav-btn ${activeMenu === "orders" ? "active" : ""}`}
          >
            🍳 Pending Orders
          </button>
          <button
            onClick={() => setActiveMenu("completed")}
            className={`nav-btn ${activeMenu === "completed" ? "active" : ""}`}
          >
            ✅ Completed Orders
          </button>
          <button
            onClick={() => setActiveMenu("inventory")}
            className={`nav-btn ${activeMenu === "inventory" ? "active" : ""}`}
          >
            📦 Inventory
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
        <h1>Welcome, {user.name || "Cook"} 👨‍🍳</h1>
        <p>Here’s your cooking dashboard.</p>

        {activeMenu === "orders" && <h2>🍳 List of Pending Orders</h2>}
        {activeMenu === "completed" && <h2>✅ Completed Orders Overview</h2>}
        {activeMenu === "inventory" && <h2>📦 Inventory Management</h2>}
      </div>
    </div>
  );
}

export default DashboardCook;
