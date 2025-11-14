// src/features/user/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

// ---------- helpers: load from localStorage ----------
const loadUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const loadToken = () => {
  try {
    return localStorage.getItem("token") || null;
  } catch {
    return null;
  }
};

const initialState = {
  user: loadUser(),
  token: loadToken(),
  status: "idle",
  error: null,
};

// ---------- THUNKS ----------

// POST /api/auth/register
export const registerUser = createAsyncThunk(
  "user/registerUser",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const res = await api.post("/auth/register", { name, email, password });
      // backend returns { id, name, email }
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Registration failed"
      );
    }
  }
);

// POST /api/auth/login
export const loginUser = createAsyncThunk(
  "user/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      // expected: { token, user: { id, name, email } }
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

// GET /api/users/me
export const fetchProfile = createAsyncThunk(
  "user/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/users/me");
      return res.data; // { _id, name, email }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to load profile"
      );
    }
  }
);

// PUT /api/users/me
export const updateProfile = createAsyncThunk(
  "user/updateProfile",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const body = { name, email };
      if (password) body.password = password;

      const res = await api.put("/users/me", body);
      return res.data; // updated { _id, name, email }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update profile"
      );
    }
  }
);

// ---------- SLICE ----------

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // simple logout action
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
      try {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      } catch {
        // ignore
      }
    },
  },
  extraReducers: (builder) => {
    // REGISTER
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        // we just store the basic user data; token comes from login
        state.user = {
          id: action.payload.id,
          name: action.payload.name,
          email: action.payload.email,
        };
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });

    // LOGIN
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user || null;
        state.token = action.payload.token || null;

        try {
          if (state.user) {
            localStorage.setItem("user", JSON.stringify(state.user));
          }
          if (state.token) {
            localStorage.setItem("token", state.token);
          }
        } catch {
          // ignore storage errors
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });

    // FETCH PROFILE
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = {
          id: action.payload._id,
          name: action.payload.name,
          email: action.payload.email,
        };
        try {
          localStorage.setItem("user", JSON.stringify(state.user));
        } catch {
          // ignore
        }
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });

    // UPDATE PROFILE
    builder
      .addCase(updateProfile.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = {
          id: action.payload._id,
          name: action.payload.name,
          email: action.payload.email,
        };
        try {
          localStorage.setItem("user", JSON.stringify(state.user));
        } catch {
          // ignore
        }
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { logout } = userSlice.actions;

// optional selectors
export const selectCurrentUser = (state) => state.user.user;
export const selectAuthStatus = (state) => state.user.status;
export const selectAuthError = (state) => state.user.error;

export default userSlice.reducer;
