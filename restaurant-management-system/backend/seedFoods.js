const mongoose = require("mongoose");
const dotenv = require("dotenv");
const FoodItem = require("../models/food.model");

dotenv.config();

// Sample food items
const foods = [
  {
    name: "Margherita Pizza",
    description: "Classic cheese and tomato pizza with fresh basil.",
    category: "mains",
    price: 299,
    imageUrl: "https://example.com/images/pizza.jpg",
    tags: ["vegetarian", "italian"],
    spiceLevel: 1,
  },
  {
    name: "Paneer Tikka",
    description: "Grilled paneer cubes marinated with Indian spices.",
    category: "starters",
    price: 199,
    imageUrl: "https://example.com/images/paneer-tikka.jpg",
    tags: ["indian", "vegetarian"],
    spiceLevel: 3,
  },
  {
    name: "Chicken Biryani",
    description: "Aromatic basmati rice with chicken and spices.",
    category: "mains",
    price: 349,
    imageUrl: "https://example.com/images/chicken-biryani.jpg",
    tags: ["indian", "non-veg"],
    spiceLevel: 4,
  },
  {
    name: "Cold Coffee",
    description: "Chilled coffee with cream and ice.",
    category: "drinks",
    price: 99,
    imageUrl: "https://example.com/images/cold-coffee.jpg",
    tags: ["beverage", "cafe"],
    spiceLevel: 0,
  },
  {
    name: "Gulab Jamun",
    description: "Traditional Indian sweet served warm.",
    category: "desserts",
    price: 120,
    imageUrl: "https://example.com/images/gulab-jamun.jpg",
    tags: ["sweet", "indian"],
    spiceLevel: 0,
  },
];

const seedFoods = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    await FoodItem.deleteMany({});
    console.log("🗑️ Old food items removed");

    await FoodItem.insertMany(foods);
    console.log("🍽️ Sample food items inserted successfully!");

    process.exit();
  } catch (err) {
    console.error("❌ Error seeding food items:", err);
    process.exit(1);
  }
};

seedFoods();
