import React from "react";
import { Link, replace, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css";
import { useContext } from "react";
import CartContext from "../../context/CartContent";

const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);

  const toggleLogout = () => {
    Cookies.remove("jwtToken");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <div className="logo">
        TRENDZ<span>PRIME</span>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/" className="navbar-link">
            Home
          </Link>
        </li>
        <li>
          <Link to="/cart" className="navbar-link">
            Cart
            <span className="cart-length"> {cart.length}</span>
          </Link>
        </li>
        <li>
          <Link to="/products" className="navbar-link">
            Products
          </Link>
        </li>
      </ul>

      <button className="logout-btn" onClick={toggleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
