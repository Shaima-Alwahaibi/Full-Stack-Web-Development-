// server/routes/userRoutes.js
const express = require("express");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const auth = require("../middleware/auth"); // ✅ middleware is a function

const router = express.Router();

/**
 * GET /api/users/me
 * Return current logged-in user (id, name, email)
 */
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("_id name email");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error("GET /api/users/me error:", err);
    res.status(500).json({ message: "Failed to load profile" });
  }
});

/**
 * PUT /api/users/me
 * Update name / email / password of current user
 */
router.put(
  "/me",
  auth,
  [
    body("name").isString().isLength({ min: 2 }).withMessage("Name is too short"),
    body("email").isEmail().withMessage("Invalid email"),
    body("password")
      .optional()
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters")
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, password } = req.body;

      const update = {
        name,
        email: email.toLowerCase()
      };

      if (password && password.trim().length > 0) {
        update.passwordHash = await bcrypt.hash(password, 10);
      }

      const user = await User.findByIdAndUpdate(req.user.id, update, {
        new: true
      }).select("_id name email");

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json(user);
    } catch (err) {
      console.error("PUT /api/users/me error:", err);
      res.status(500).json({ message: "Failed to update profile" });
    }
  }
);

module.exports = router;
