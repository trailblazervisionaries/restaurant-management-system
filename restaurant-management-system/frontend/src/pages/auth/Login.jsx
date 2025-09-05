// src/components/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      }, { withCredentials: true });
      const user = res.data.user;

      setUser(user);
      localStorage.setItem("role", user.role);
      localStorage.setItem("name", user.name);
      localStorage.setItem("token", res.data.token);

      if (user.role === "admin") navigate("/admin");
      else if (user.role === "waiter") navigate("/waiter");
      else if (user.role === "cook") navigate("/cook");
      else if (user.role === "manager") navigate("/manager");
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.msg || err.message));
    }
  };

  return (
    <div className="login-container">
      {/* Left Section */}
      <div className="login-left">
        <img src="/logo.png" alt="Cafe Logo" className="login-logo" />
        <h2>
          Welcome to <span>The Northern Café</span>
        </h2>
        <p className="subtitle">Please login to continue</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <a href="#" className="forgot-link">
          Forgot password?
        </a>
      </div>


    </div>
  );
}

export default Login;
