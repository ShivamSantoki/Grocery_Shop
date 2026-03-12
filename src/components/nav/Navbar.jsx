import React from "react";
import { Link } from "react-router-dom";
// import "./Navbar.css"; // Ensure this file exists
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">MyApp</div>
      <ul className="nav-links">
  <li><Link to="/">Home</Link></li>  {/* ✅ Correct Home Link */}
  <li><Link to="/about">About</Link></li>
  <li><Link to="/features">Features</Link></li>
  <li><Link to="/blogs">Blogs</Link></li>
  <li><Link to="/contact">Contact</Link></li>
  <li><Link to="/profile">Profile</Link></li>
  <li><Link to="/order">Order</Link></li>
</ul>


    </nav>
  );
};

// ✅ Ensure this default export exists
export default Navbar;
