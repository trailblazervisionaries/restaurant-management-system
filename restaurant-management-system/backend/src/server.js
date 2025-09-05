require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(cookieParser());

// ✅ Enable CORS (allow requests from frontend)
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ✅ Connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ DB Error:", err));

// ✅ Import routes
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const foodRoutes = require("./routes/food.routes");
const orderRoutes = require("./routes/order.routes");

// ✅ Base test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// ✅ Use routes
app.use("/api/auth", authRoutes);     // login, register
app.use("/api/admin", adminRoutes);   // admin CRUD users
app.use("/api/foods", foodRoutes);    // food menu
app.use("/api/orders", orderRoutes);  // order management

// ✅ Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
