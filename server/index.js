// server/index.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./db");

const authRoutes = require("./routes/authRoutes");
const flowerRoutes = require("./routes/flowerRoutes");
const orderRoutes = require("./routes/orderRoutes");

dotenv.config();
connectDB(); // uses MONGO_URI from .env

const app = express();

app.use(cors());
app.use(express.json());

// simple test route
app.get("/", (req, res) => {
  res.send("Flower API is running");
});

// ✅ AUTH routes
app.use("/api/auth", authRoutes);

// ✅ FLOWER routes
app.use("/api/flowers", flowerRoutes);

// ✅ ORDER routes
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 5019;
app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
});
