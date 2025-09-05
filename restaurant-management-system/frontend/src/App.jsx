import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/HomePage";
import Login from "./pages/auth/Login";
import DashboardAdmin from "./pages/dashboard/DashboardAdmin";
import DashboardManager from "./pages/dashboard/DashboardManager";
import DashboardCook from "./pages/dashboard/DashboardCook";
import DashboardWaiter from "./pages/dashboard/DashboardWaiter";
import axios from "axios";


function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ✅ Check if user is logged in using JWT cookie
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          withCredentials: true, // send cookies with request
        });
        setUser(res.data.user);
      } catch (err) {
        console.log("Not logged in");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home setUser={setUser} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />

        {/* ✅ Role-based protected routes */}
        <Route
          path="/admin"
          element={
            user?.role === "admin" ? (
              <DashboardAdmin user={user} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/waiter"
          element={
            user?.role === "waiter" ? (
              <DashboardWaiter user={user} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/cook"
          element={
            user?.role === "cook" ? (
              <DashboardCook user={user} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/manager"
          element={
            user?.role === "manager" ? (
              <DashboardManager user={user} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
