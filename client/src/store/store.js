// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import flowersReducer from "../features/flowers/flowerSlice";
import cartReducer from "../features/cart/cartSlice";
import userReducer from "../features/user/userSlice";

const store = configureStore({
  reducer: {
    flowers: flowersReducer,
    cart: cartReducer,
    user: userReducer,
  },
});

export default store;
