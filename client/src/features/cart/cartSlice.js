// src/features/cart/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "cart";

// ---------- localStorage helpers ----------
const loadCartFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item === "object");
  } catch (err) {
    console.error("Failed to load cart from storage:", err);
    return [];
  }
};

const saveCartToStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.error("Failed to save cart to storage:", err);
  }
};

// ---------- initial state ----------
const initialState = {
  items: loadCartFromStorage(),
};

// ---------- slice ----------
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    /**
     * Accepts either:
     * 1) addToCart({ flower, qty })   // used from Home / FlowerDetails
     * 2) addToCart({ id, name, price, imageUrl, stock, quantity })
     */
    addToCart: (state, action) => {
      const payload = action.payload || {};

      // new style: { flower, qty }
      let flower = payload.flower;
      let quantity =
        payload.quantity !== undefined
          ? payload.quantity
          : payload.qty !== undefined
          ? payload.qty
          : 1;

      // fallback: payload itself is the flower
      if (!flower) {
        flower = payload;
      }

      const id = flower._id || flower.id;
      if (!id) {
        console.warn("addToCart: no id/_id in payload", payload);
        return;
      }

      const existing = state.items.find((item) => item.id === id);

      const safePrice =
        typeof flower.price === "number"
          ? flower.price
          : Number(flower.price) || 0;

      const name = flower.name || "Unknown flower";

      if (existing) {
        existing.quantity += Number(quantity) || 1;
      } else {
        state.items.push({
          id,
          name,
          price: safePrice,
          imageUrl: flower.imageUrl || flower.image || "",
          stock:
            typeof flower.stock === "number"
              ? flower.stock
              : Number(flower.stock) || 0,
          quantity: Number(quantity) || 1,
          comment: "",
        });
      }

      saveCartToStorage(state.items);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;

      const q = Number(quantity);
      if (Number.isNaN(q) || q <= 0) return;

      item.quantity = q;
      saveCartToStorage(state.items);
    },

    updateComment: (state, action) => {
      const { id, comment } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;

      item.comment = comment || "";
      saveCartToStorage(state.items);
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
      saveCartToStorage(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      saveCartToStorage(state.items);
    },
  },
});

// ---------- selectors ----------
export const selectCartItems = (state) => state.cart.items || [];

export const selectCartTotal = (state) => {
  const items = Array.isArray(state.cart.items) ? state.cart.items : [];
  return items
    .filter(
      (item) =>
        item &&
        typeof item.price === "number" &&
        typeof item.quantity === "number"
    )
    .reduce((total, item) => total + item.price * item.quantity, 0);
};

// ---------- exports ----------
export const {
  addToCart,
  updateQuantity,
  updateComment,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
