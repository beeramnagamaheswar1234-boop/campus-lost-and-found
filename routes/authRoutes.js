
const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

// Generate JWT token
const makeToken = user =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );

// Return safe user details
const safeUser = user => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

// Register
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password (minimum 6 characters) are required"
      });
    }

    const exists = await User.findOne({
      email: email.toLowerCase()
    });

    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: await bcrypt.hash(password, 12)
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token: makeToken(user),
      user: safeUser(user)
    });

  } catch (error) {
    next(error);
  }
});

// Login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase()
    }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      token: makeToken(user),
      user: safeUser(user)
    });

  } catch (error) {
    next(error);
  }
});

// Get logged-in user
router.get("/me", protect, (req, res) => {
  res.json({
    success: true,
    user: safeUser(req.user)
  });
});

// Logout
router.post("/logout", protect, (req, res) => {
  res.json({
    success: true,
    message: "Logged out. Remove the token from this browser."
  });
});

module.exports = router;
