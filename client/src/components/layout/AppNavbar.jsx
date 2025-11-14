// src/components/layout/AppNavbar.jsx
import React from "react";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink as RSNavLink,
  NavbarText,
} from "reactstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../features/user/userSlice";
import { selectCartItems } from "../../features/cart/cartSlice";

const AppNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const cartItems = useSelector(selectCartItems);
  const cartCount = cartItems.reduce((sum, i) => sum + (i.quantity || 0), 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Navbar color="light" light expand="md" className="mb-4 px-4">
      <NavbarBrand tag={NavLink} to="/">
        Flower Shop
      </NavbarBrand>

      <Nav className="me-auto" navbar>
        {user && (
          <>
            <NavItem>
              <RSNavLink tag={NavLink} to="/">
                Home
              </RSNavLink>
            </NavItem>
            <NavItem>
              <RSNavLink tag={NavLink} to="/about">
                About
              </RSNavLink>
            </NavItem>
            <NavItem>
              <RSNavLink tag={NavLink} to="/cart">
                Cart ({cartCount})
              </RSNavLink>
            </NavItem>
          </>
        )}
      </Nav>

      <Nav navbar>
        {!user ? (
          <>
            <NavItem>
              <RSNavLink tag={NavLink} to="/login">
                Login
              </RSNavLink>
            </NavItem>
            <NavItem>
              <RSNavLink tag={NavLink} to="/register">
                Register
              </RSNavLink>
            </NavItem>
          </>
        ) : (
          <>
            <NavbarText className="me-3">
              Welcome,&nbsp;
              <NavLink to="/profile" style={{ textDecoration: "none" }}>
                {user.name || "User"}
              </NavLink>
            </NavbarText>
            <NavItem>
              <RSNavLink href="#" onClick={handleLogout}>
                Logout
              </RSNavLink>
            </NavItem>
          </>
        )}
      </Nav>
    </Navbar>
  );
};

export default AppNavbar;
