import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Settings } from "lucide-react";
import "./Dashboard_CSS/DashboardManager.css"; // Import CSS

function DashboardManager({ user }) {
  const [activeMenu, setActiveMenu] = useState("overview");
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
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>{user.name || "Manager"}</h2>
        <p>Role: {user.role}</p>

        {/* Navigation */}
        <nav>
          <button
            className={activeMenu === "overview" ? "active" : ""}
            onClick={() => setActiveMenu("overview")}
          >
            📊 Overview
          </button>
          <button
            className={activeMenu === "staff" ? "active" : ""}
            onClick={() => setActiveMenu("staff")}
          >
            👥 Manage Staff
          </button>
          <button
            className={activeMenu === "inventory" ? "active" : ""}
            onClick={() => setActiveMenu("inventory")}
          >
            📦 Inventory
          </button>
          <button
            className={activeMenu === "reports" ? "active" : ""}
            onClick={() => setActiveMenu("reports")}
          >
            💰 Sales Reports
          </button>
          <button
            className={activeMenu === "tables" ? "active" : ""}
            onClick={() => setActiveMenu("tables")}
          >
            🔄 Table Change Requests
          </button>
        </nav>

        {/* Bottom (Settings + Logout) */}
        <div className="sidebar-bottom">
          <button
            className="settings-btn"
            onClick={() => setShowPasswordForm(!showPasswordForm)}
          >
            <Settings size={20} color="#fff" />
            Settings
          </button>

          {showPasswordForm && (
            <form className="password-form" onSubmit={handlePasswordChange}>
              <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <button type="submit">Change</button>
            </form>
          )}

          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Welcome, {user.name || "Manager"} 🧑‍💼</h1>
        <p>Manage the restaurant here.</p>

        {activeMenu === "overview" && (
          <div>
            <h2>📊 Overview</h2>
            <p>Daily summary of restaurant performance.</p>
          </div>
        )}
        {activeMenu === "staff" && (
          <div>
            <h2>👥 Staff Management</h2>
            <ul>
              <li>Cook 1 - Online ✅</li>
              <li>Cook 2 - Offline ❌</li>
              <li>Waiter 1 - Online ✅</li>
            </ul>
          </div>
        )}
        {activeMenu === "inventory" && (
          <div>
            <h2>📦 Inventory Management</h2>
            <ul>
              <li>Tomatoes: 50kg</li>
              <li>Cheese: 20kg</li>
              <li>Pasta: 30kg</li>
            </ul>
          </div>
        )}
        {activeMenu === "reports" && (
          <div>
            <h2>💰 Sales Reports</h2>
            <ul>
              <li>Today: ₹12,500</li>
            </ul>
          </div>
        )}
        {activeMenu === "tables" && (
          <div>
            <h2>🔄 Table Change Requests</h2>
            <ul>
              <li>Request #101 - Table 4 → Table 7 (Pending)</li>
              <li>Request #102 - Table 2 → Table 5 (Approved)</li>
              <li>Request #103 - Table 6 → Table 3 (Rejected)</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardManager;
