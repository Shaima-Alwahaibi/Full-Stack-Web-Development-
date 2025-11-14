// server/routes/flowerRoutes.js
const express = require("express");
const Flower = require("../models/Flower");

const router = express.Router();

// GET /api/flowers  -> all flowers
router.get("/", async (req, res) => {
  try {
    const flowers = await Flower.find().sort({ name: 1 });
    res.json(flowers);
  } catch (err) {
    console.error("Get flowers error:", err);
    res.status(500).json({ message: "Failed to fetch flowers" });
  }
});

// GET /api/flowers/:id  -> one flower
router.get("/:id", async (req, res) => {
  try {
    const flower = await Flower.findById(req.params.id);
    if (!flower) {
      return res.status(404).json({ message: "Flower not found" });
    }
    res.json(flower);
  } catch (err) {
    console.error("Get flower error:", err);
    res.status(500).json({ message: "Failed to fetch flower" });
  }
});

module.exports = router;
