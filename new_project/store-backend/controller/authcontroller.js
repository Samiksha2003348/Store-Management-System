const { User, Store } = require("../models"); // Import both together
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

require('dotenv').config();

// Signup function

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    // If Owner → Create Store Automatically
    if (role === "owner") {
      await Store.create({
        name: `${name}'s Store`,
        description: "Welcome to my store",
        ownerId: user.id,
      });
    }

    return res.status(201).json({ message: "Signup successful", user });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Signup failed", err });
  }
};




// Login function
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: 'Invalid password' });

        // Generate JWT token
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ message: 'Login successful', token, user });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};



exports.getOwners = async (req, res) => {
  try {
    const owners = await User.findAll({
      where: { role: "owner" },
      attributes: ["id", "name", "email"]
    });
    res.json(owners);
  } catch (error) {
    res.status(500).json({ message: "Error fetching owners", error });
  }
};

