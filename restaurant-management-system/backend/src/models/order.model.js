const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    tableNumber: {
      type: Number,
      required: true,
    },
    waiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // linked to waiter user
      required: true,
    },
    items: [
      {
        food: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "FoodItem",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },
        spiceLevel: {
          type: Number,
          min: 0,
          max: 5,
          default: 0,
        },
      },
    ],
    status: {
      type: String,
      enum: ["pending", "in-kitchen", "ready", "served", "cancelled"],
      default: "pending",
    },
    totalPrice: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Auto-calc totalPrice before save
OrderSchema.pre("save", async function (next) {
  if (this.items && this.items.length > 0) {
    const FoodItem = mongoose.model("FoodItem");
    let total = 0;

    for (let item of this.items) {
      const food = await FoodItem.findById(item.food);
      if (food) {
        total += food.price * item.quantity;
      }
    }

    this.totalPrice = total;
  }
  next();
});

module.exports = mongoose.model("Order", OrderSchema);
