import React, { useState } from "react";
import Navbar from "../../components/Navbar";

function Drinks() {
  const [menuItems] = useState([
    { id: 1, title: "☕ Coffee", desc: "Hot and fresh", price: 100 },
    { id: 2, title: "🧃 Juice", desc: "Fresh fruit juice", price: 80 },
    { id: 3, title: "🥤 Soft Drink", desc: "Chilled soda", price: 50 },
  ]);

  const handleAddToCart = (item) => {
    alert(`${item.title} added to cart!`);
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: "40px", backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
        <h1 style={{ textAlign: "center", color: "#d35400" }}>🍹 Drinks Menu</h1>

        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={handleAddToCart} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuCard({ item, onAdd }) {
  const [qty, setQty] = useState(1);

  return (
    <div style={{
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "12px",
      backgroundColor: "#fff",
      width: "220px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      <div>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
      <div>
        <p>₹{item.price * qty}</p>
        <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "5px" }}>
          <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)}>+</button>
        </div>
        <button onClick={() => onAdd({ ...item, qty })} style={{ width: "100%", backgroundColor: "#d35400", color: "#fff", padding: "8px 0", borderRadius: "6px" }}>Add to Cart</button>
      </div>
    </div>
  );
}

export default Drinks;
