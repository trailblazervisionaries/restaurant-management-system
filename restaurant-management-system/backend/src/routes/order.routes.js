const express = require("express");
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/order.controller");

const {
  authMiddleware,
  authorizeRoles,
} = require("../middlewares/auth.middleware"); // ✅ correct import names

const router = express.Router();

/**
 * @route   GET /api/orders
 * @desc    Get all orders (Admin/Manager only)
 */
router.get("/", authMiddleware, authorizeRoles("admin", "manager"), getOrders);

/**
 * @route   GET /api/orders/:id
 * @desc    Get single order by ID (Admin/Manager/Waiter)
 */
router.get("/:id", authMiddleware, authorizeRoles("admin", "manager", "waiter"), getOrderById);

/**
 * @route   POST /api/orders
 * @desc    Create a new order (Waiter/User)
 */
router.post("/", authMiddleware, authorizeRoles("waiter", "user"), createOrder);

/**
 * @route   PUT /api/orders/:id
 * @desc    Update order status (Admin/Manager/Waiter)
 */
router.put("/:id", authMiddleware, authorizeRoles("admin", "manager", "waiter"), updateOrderStatus);

/**
 * @route   DELETE /api/orders/:id
 * @desc    Delete order (Admin only)
 */
router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteOrder);

module.exports = router;
