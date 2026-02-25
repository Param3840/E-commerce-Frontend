import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Left side: logo */}
      <div className="navbar-left">
        <img src="/images/logo.png" alt="Logo" className="navbar-logo" />
      </div>

      {/* Right side: home + cart */}
      <div className="navbar-right">
        <Link to="/" className="home-link">
          Home
        </Link>
        <Link to="/cart" className="cart-link">
          <img src="/images/shopping-cart.png" alt="Cart" className="cart-icon" />
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
