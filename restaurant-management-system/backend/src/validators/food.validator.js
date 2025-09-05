const { body, validationResult } = require("express-validator");

// ✅ Middleware to check validation results
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.param,
        message: err.msg,
      })),
    });
  }
  next();
};

// ✅ Validation for creating a new food item
const createFoodValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Food name is required"),

  body("price")
    .isFloat({ min: 0 })
    .withMessage("Price must be a valid number >= 0"),

  body("category")
    .trim()
    .notEmpty()
    .withMessage("Category is required"),

  handleValidation, // 👈 add this at the end
];

// ✅ Validation for updating a food item
const updateFoodValidator = [
  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Food name cannot be empty"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a valid number >= 0"),

  body("category")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Category cannot be empty"),

  handleValidation, // 👈 add this at the end
];

module.exports = {
  createFoodValidator,
  updateFoodValidator,
};
