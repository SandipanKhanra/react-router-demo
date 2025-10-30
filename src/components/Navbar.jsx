import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navActiveStyles = ({ isActive }) => {
    return {
      fontWeight: isActive ? "bold" : "normal",
      textDecoration: isActive ? "none" : "underline",
    };
  };

  return (
    <nav>
      <NavLink style={navActiveStyles} to="/">
        Home
      </NavLink>
      <NavLink style={navActiveStyles} to="/about">
        About
      </NavLink>
      <NavLink style={navActiveStyles} to="/products">
        Products
      </NavLink>
    </nav>
  );
};

export default Navbar;
