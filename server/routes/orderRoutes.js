// server/routes/orderRoutes.js
// server/routes/orderRoutes.js
const express = require("express");
const Order = require("../models/Order");
const Flower = require("../models/Flower");
const auth = require("../middleware/auth");  // ✅ this is now a function

const router = express.Router();


// POST /api/orders  (create order)
router.post("/", auth, async (req, res) => {
  try {
    const { items, category, delivery, gift, date, location } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order items are required." });
    }

    // Get all flower prices
    const flowerIds = items.map((i) => i.flowerId);
    const flowers = await Flower.find({ _id: { $in: flowerIds } });

    const flowerMap = new Map();
    flowers.forEach((f) => flowerMap.set(String(f._id), f));

    let total = 0;
    const orderItems = items.map((i) => {
      const flower = flowerMap.get(String(i.flowerId));
      if (!flower) {
        throw new Error(`Flower not found: ${i.flowerId}`);
      }
      const qty = Number(i.qty) || 1;
      total += qty * flower.price;

      return {
        flower: flower._id,
        qty,
        comment: i.comment || ""
      };
    });

    const order = new Order({
      user: req.user.id,
      items: orderItems,
      category,
      delivery,
      gift,
      date: date ? new Date(date) : undefined,
      location,
      total
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ message: "Failed to create order" });
  }
});

// GET /api/orders  (current user orders)
router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.flower")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error("Get orders error:", err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

module.exports = router;
