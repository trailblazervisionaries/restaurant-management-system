const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// ✅ Middleware to check if user is authenticated
const isAuthenticatedUser = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password"); // attach user to request
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "Token is not valid" });
  }
};

// ✅ Middleware to check roles
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ success: false, message: "Access denied" });
    }
    next();
  };
};

// ✅ Export both names (so your old code works without changes)
module.exports = {
  authenticate: isAuthenticatedUser, // old name
  authMiddleware: isAuthenticatedUser, // alias for routes
  authorizeRoles,
};
