// src/components/DashboardWaiter.js
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Settings } from "lucide-react";
import axios from "axios";
import "./Dashboard_CSS/DashboardWaiter.css"; // ✅ Import CSS

function DashboardWaiter({ user }) {
  const [activeMenu, setActiveMenu] = useState("home");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuItems, setMenuItems] = useState([]); // ✅ store fetched menu
  const navigate = useNavigate();

  // Fetch menu when New Order is clicked
  useEffect(() => {
    if (activeMenu === "newOrder") {
      axios
        .get("http://localhost:5000/api/foods") // adjust API if needed
        .then((res) => {
          if (res.data.success) {
            setMenuItems(res.data.data);
          }
        })
        .catch((err) => console.error("Error fetching menu:", err));
    }
  }, [activeMenu]);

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
      {/* Mobile Menu Toggle */}
      <div className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        ☰ Menu
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2>{user.name || "Waiter"}</h2>
        <p>Role: {user.role}</p>

        {/* Navigation */}
        <nav>
          <button
            className={activeMenu === "home" ? "active" : ""}
            onClick={() => setActiveMenu("home")}
          >
            🏠 Home
          </button>
          <button
            className={activeMenu === "newOrder" ? "active" : ""}
            onClick={() => setActiveMenu("newOrder")}
          >
            ➕ New Order
          </button>
          <button
            className={activeMenu === "orderHistory" ? "active" : ""}
            onClick={() => setActiveMenu("orderHistory")}
          >
            📜 Order History
          </button>
        </nav>

        {/* Settings + Password Form */}
        <button
          className="settings-btn"
          onClick={() => setShowPasswordForm(!showPasswordForm)}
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

        {/* Logout */}
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Topbar */}
        <div className="topbar">
          <h1>Welcome, {user.name || "Waiter"} 🧑‍🍳</h1>
          <div className="notifications">🔔 Notifications</div>
        </div>

        {/* Placeholder Pages */}
        {activeMenu === "home" && (
          <div>
            <h2>🏠 Active Orders</h2>
            <p>Orders currently being processed will appear here.</p>
          </div>
        )}

        {activeMenu === "newOrder" && (
          <div>
            <h2>➕ Create a New Order</h2>
            <p>Select table, items, and quantity here.</p>

            {/* ✅ Display menu items */}
            <div className="menu-list">
              {menuItems.length > 0 ? (
                menuItems.map((item) => (
                  <div key={item._id} className="menu-card">
                    <h4>{item.name}</h4>
                    <p>₹{item.price}</p>
                  </div>
                ))
              ) : (
                <p>No menu items available.</p>
              )}
            </div>
          </div>
        )}

        {activeMenu === "orderHistory" && (
          <div>
            <h2>📜 Order History</h2>
            <p>Past orders will be listed here.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardWaiter;
