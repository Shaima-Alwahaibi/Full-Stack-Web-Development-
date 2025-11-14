// server/models/Order.js
const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    flower: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Flower",
      required: true
    },
    qty: {
      type: Number,
      required: true,
      min: 1
    },
    comment: {
      type: String
    }
  },
  { _id: false }
);

const locationSchema = new mongoose.Schema(
  {
    lat: Number,
    lng: Number,
    address: String
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    items: {
      type: [orderItemSchema],
      required: true
    },
    category: {
      type: String
    },
    delivery: {
      type: String,
      enum: ["normal", "express"],
      default: "normal"
    },
    gift: {
      type: Boolean,
      default: false
    },
    date: {
      type: Date
    },
    location: locationSchema,
    total: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Order || mongoose.model("Order", orderSchema);
