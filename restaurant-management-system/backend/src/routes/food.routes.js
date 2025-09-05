const express = require("express");
const router = express.Router();

// Controllers
const {
  createFood,
  getFoods,
  getFoodById,
  updateFood,
  deleteFood,
} = require("../controllers/food.controller");

// Validators
const {
  createFoodValidator,
  updateFoodValidator,
} = require("../validators/food.validator");

// Middleware
const { authenticate, authorizeRoles } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

/**
 * @route   GET /api/foods
 * @desc    Get all available food items
 * @access  Public (also waiter, users, admin)
 */
router.get("/", getFoods);

/**
 * @route   GET /api/foods/:id
 * @desc    Get a single food item by ID
 * @access  Public
 */
router.get("/:id", getFoodById);

/**
 * @route   POST /api/foods
 * @desc    Create new food item
 * @access  Admin / Manager
 */
router.post(
  "/",
  authenticate,
  authorizeRoles("admin", "manager"),
  createFoodValidator,
  validate, // runs after validation to handle errors
  createFood
);

/**
 * @route   PUT /api/foods/:id
 * @desc    Update food item
 * @access  Admin / Manager
 */
router.put(
  "/:id",
  authenticate,
  authorizeRoles("admin", "manager"),
  updateFoodValidator,
  validate,
  updateFood
);

/**
 * @route   DELETE /api/foods/:id
 * @desc    Delete food item (soft delete)
 * @access  Admin / Manager
 */
router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin", "manager"),
  deleteFood
);

module.exports = router;
