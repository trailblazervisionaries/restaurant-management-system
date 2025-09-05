const express = require("express");
const router = express.Router();
const { loginUser, registerUser, auth } = require("../controllers/auth.controller");

// Auth routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", auth);



module.exports = router;
