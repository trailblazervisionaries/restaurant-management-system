import { useState } from "react";

// MenuCard Component with quantity selector
function MenuCard({ item, onAdd }) {
  const [qty, setQty] = useState(1);

  const increment = () => setQty((prev) => prev + 1);
  const decrement = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        backgroundColor: "#fff",
        width: "220px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h3 style={{ fontSize: "1.3rem" }}>{item.title}</h3>
        <p style={{ fontSize: "0.95rem", color: "#555" }}>{item.desc}</p>
      </div>

      <div style={{ marginTop: "10px" }}>
        <p style={{ fontWeight: "bold", fontSize: "1rem" }}>
          ₹{item.price * qty}
        </p>

        {/* Quantity Selector */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "5px",
          }}
        >
          <button
            onClick={decrement}
            style={{
              padding: "4px 8px",
              backgroundColor: "#ccc",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            −
          </button>
          <span style={{ fontWeight: "bold" }}>{qty}</span>
          <button
            onClick={increment}
            style={{
              padding: "4px 8px",
              backgroundColor: "#ccc",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            +
          </button>
        </div>

        <button
          onClick={() => onAdd({ ...item, qty })}
          style={{
            marginTop: "5px",
            padding: "8px 12px",
            backgroundColor: "#d35400",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            width: "100%",
            fontSize: "14px",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default MenuCard;
