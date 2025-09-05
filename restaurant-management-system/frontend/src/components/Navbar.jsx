// src/components/Navbar.jsx
import React, { useState } from "react";
import { Search, ShoppingCart, X, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Pizza", qty: 2, price: 250 },
    { id: 2, name: "Pasta", qty: 1, price: 180 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const incrementQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decrementQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 } : item
      )
    );
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-logo">
            <img src="/northern-logo.png" alt="Logo" className="logo-img" />
            <span className="restaurant-name">THE NORTHERN CAFE</span>
          </div>

          {/* Menu (Desktop) */}
          <div className={`navbar-menu ${isMenuOpen ? "open" : ""}`}>
            <a href="#">Drinks</a>
            <a href="#">Breakfast</a>
            <a href="#">Lunch</a>
            <a href="#">Dinner</a>
            <a href="#">Bakery</a>

            {/* Search inside mobile menu */}
            <div className="navbar-search mobile-only">
              <input type="text" placeholder="Search..." />
              <Search className="search-icon" />
            </div>

            {/* Cart inside mobile menu */}
            <div className="navbar-cart mobile-only" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="cart-icon" />
              {cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.length}</span>
              )}
            </div>

            {/* Staff Login inside mobile menu */}
            <button
              className="staff-login-btn mobile-only"
              onClick={() => {
                setIsMenuOpen(false);
                navigate("/login");
              }}
            >
              Staff Login
            </button>
          </div>

          {/* Right Section (Desktop only) */}
          <div className="navbar-right desktop-only">
            <div className="navbar-search">
              <input type="text" placeholder="Search..." />
              <Search className="search-icon" />
            </div>

            <div className="navbar-cart" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="cart-icon" />
              {cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.length}</span>
              )}
            </div>

            <button className="staff-login-btn" onClick={() => navigate("/login")}>
              Staff Login
            </button>
          </div>

          {/* Hamburger (Mobile/Tab only) */}
          <div className="hamburger mobile-only" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      <div className={`cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <X className="close-icon" onClick={() => setIsCartOpen(false)} />
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button onClick={() => decrementQty(item.id)} className="qty-btn">−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => incrementQty(item.id)} className="qty-btn">+</button>
                  <span style={{ marginLeft: "10px" }}>{item.name}</span>
                </div>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <strong>Total: ₹{totalPrice}</strong>
          <button className="checkout-btn">Checkout</button>
        </div>
      </div>
    </>
  );
}
