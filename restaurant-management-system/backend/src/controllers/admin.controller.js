const User = require("../models/user.model.js");
const bcrypt = require("bcryptjs");

// CREATE User
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashedPassword, role });
    await newUser.save();

    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// READ Users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } }); // exclude admin
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// UPDATE User
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, role },
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// DELETE User
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ msg: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
