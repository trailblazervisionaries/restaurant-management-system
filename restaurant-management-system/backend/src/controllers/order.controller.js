// src/controllers/order.controller.js

const Order = require("../models/order.model");
const FoodItem = require("../models/food.model");

// @desc Create a new order
// @route POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const { tableNumber, items = [], notes } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "Order must have items" });
    }

    // Normalize items: accept { food, foodId, quantity, qty, spiceLevel }
    const normalizedItems = items.map((i) => ({
      food: i.food || i.foodId,
      quantity: i.quantity || i.qty || 1,
      spiceLevel: i.spiceLevel || 0,
    }));

    // Verify all food items exist and are available
    for (let i of normalizedItems) {
      if (!i.food) {
        return res.status(400).json({ success: false, message: "Invalid food item reference" });
      }
      const food = await FoodItem.findById(i.food);
      if (!food || food.isDeleted || !food.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `Invalid or unavailable food item: ${i.food}`,
        });
      }
    }

    const order = new Order({
      waiter: req.user?.id || null, // make sure auth middleware sets req.user
      tableNumber,
      items: normalizedItems,
      notes,
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get all orders (Admin/Manager)
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("waiter", "name email")
      .populate("items.food", "name price");
    res.status(200).json({
      success: true,
      message: "All orders fetched",
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get all active orders (for waiter / kitchen)
exports.getActiveOrders = async (req, res) => {
  try {
    const orders = await Order.find({ status: { $in: ["pending", "preparing", "ready"] } })
      .populate("waiter", "name email")
      .populate("items.food", "name price");

    res.status(200).json({
      success: true,
      message: "Active orders fetched",
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get waiter’s own order history
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ waiter: req.user?.id })
      .sort({ createdAt: -1 })
      .populate("items.food", "name price");

    res.status(200).json({
      success: true,
      message: "Your orders fetched",
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update order status
// @route PUT /api/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ["pending", "preparing", "ready", "served", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.status(200).json({
      success: true,
      message: `Order status updated to ${status}`,
      data: order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Delete order
exports.deleteOrder = async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    res.status(200).json({ success: true, message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get single order details
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("waiter", "name email")
      .populate("items.food", "name price");

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
