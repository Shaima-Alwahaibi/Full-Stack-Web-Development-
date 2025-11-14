// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AppNavbar from "./components/layout/AppNavbar";
import Footer from "./components/layout/Footer";

import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Cart from "./components/pages/Cart";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Profile from "./components/pages/Profile";
import CheckoutSuccess from "./components/pages/CheckoutSuccess";
import FlowerDetails from "./components/pages/FlowerDetails"; // ✅ IMPORTED
import ProtectedRoute from "./components/common/ProtectedRoute";

const App = () => {
  return (
    <>
      <AppNavbar />

      <div className="flex-grow-1">
        <Routes>
          {/* public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* protected – only after login */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout-success" element={<CheckoutSuccess />} />

            {/* ✅ DETAILS PAGE (protected) */}
            <Route path="/flowers/:id" element={<FlowerDetails />} />
          </Route>

          {/* any unknown path -> go to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
