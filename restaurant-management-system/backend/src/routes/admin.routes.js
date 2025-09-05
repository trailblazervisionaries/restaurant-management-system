const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");

// CRUD Routes
router.post("/users", adminController.createUser);
router.get("/users", adminController.getUsers);
router.put("/users/:id", adminController.updateUser);
router.delete("/users/:id", adminController.deleteUser);

module.exports = router;
