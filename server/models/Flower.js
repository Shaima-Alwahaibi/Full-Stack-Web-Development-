// server/models/Flower.js
const mongoose = require("mongoose");

const flowerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    description: { type: String, default: "" },
    category: { type: String, default: "" },
    imageUrl: { type: String, default: "" }
  },
  { timestamps: true }
);

// avoid OverwriteModelError in dev
module.exports =
  mongoose.models.Flower || mongoose.model("Flower", flowerSchema);
