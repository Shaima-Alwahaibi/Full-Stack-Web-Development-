// src/features/flowers/flowerSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

// thunk: load flowers from backend
export const fetchFlowers = createAsyncThunk(
  "flowers/fetchFlowers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/flowers");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch flowers"
      );
    }
  }
);

const initialState = {
  items: [],
  status: "idle",     // idle | loading | succeeded | failed
  error: null,
  searchTerm: "",     // for navbar search
};

const flowersSlice = createSlice({
  name: "flowers",
  initialState,
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload || "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFlowers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchFlowers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchFlowers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setSearchTerm } = flowersSlice.actions;
export default flowersSlice.reducer;
