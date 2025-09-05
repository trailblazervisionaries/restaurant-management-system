const express = require("express");
const { authMiddleware } = require("../middlewares/auth.middleware");
const { rbac } = require("../middlewares/rbac.middleware");

const router = express.Router();

router.get("/admin", authMiddleware, rbac(["admin"]), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

router.get("/waiter", authMiddleware, rbac(["waiter"]), (req, res) => {
  res.json({ message: "Welcome Waiter" });
});

router.get("/cook", authMiddleware, rbac(["cook"]), (req, res) => {
  res.json({ message: "Welcome Cook" });
});

router.get("/Manager", authMiddleware, rbac(["Manager"]), (req, res) => {
  res.json({ message: "Welcome Manager" });
});

module.exports = router;
