const mongoose = require("mongoose");

const FoodItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    category: {
      type: String,
      enum: ["drinks", "starters", "mains", "desserts", "others"],
      default: "others",
      index: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
      index: true,
    },
    imageUrl: {
      type: String,
      default: "", // Placeholder until we upload real images
    },
    spiceLevel: {
      type: Number,
      min: 0,
      max: 5,
      default: 0, // 0 = not spicy
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FoodItem", FoodItemSchema);
