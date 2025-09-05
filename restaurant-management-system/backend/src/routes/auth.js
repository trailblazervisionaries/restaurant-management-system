const express = require("express");
const { registerUser, loginUser } = require("../controllers/auth.controller");
const { authenticate, authorize } = require("../middlewares/auth.middleware");

const router = express.Router();

// Register a new user
router.post("/register", registerUser);

// Login existing user
router.post("/login", loginUser);

// Optional test route (public)
router.get("/test", (req, res) => {
  res.json({ message: "Auth routes are working!" });
});

// ✅ Example of a protected route (only logged-in users)
router.get("/profile", authenticate, (req, res) => {
  res.json({
    message: "This is your profile",
    user: req.user, // user payload from JWT
  });
});

// ✅ Example of a restricted route (only Admin/Manager)
router.get("/admin-only", authenticate, authorize(["admin", "manager"]), (req, res) => {
  res.json({
    message: "Welcome Admin/Manager! You have special access.",
    user: req.user,
  });
});

module.exports = router;
