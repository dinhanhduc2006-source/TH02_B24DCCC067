import React from "react";
import { NavLink } from "react-router-dom";

const Header: React.FC = () => {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    marginRight: "20px",
  };

  const activeStyle = {
    color: "#61dafb",
  };

  const headerStyle = {
    backgroundColor: "#333",
    padding: "10px 20px",
  };

  return (
    <header style={headerStyle}>
      <nav>
        <NavLink
          to="/"
          style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
        >
          Bài 1
        </NavLink>
        <NavLink
          to="/students"
          style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
        >
          Bài 2
        </NavLink>
        <NavLink
          to="/news"
          style={({ isActive }) => (isActive ? activeStyle : linkStyle)}
        >
          Bài 3
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
