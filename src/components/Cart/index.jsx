import React from "react";
import Navbar from "../Navbar";
import "./index.css";
import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";
import { useContext } from "react";
import CartContext from "../../context/CartContent";

const Cart = () => {
  const { cart } = useContext(CartContext);
  if (Cookies.get("jwtToken") === undefined) {
    return <Navigate to="/login" replace />;
  }

  //  If not signed in, then navigate to login page
  const emptyCartContainer = () => {
    return (
      <div className="cart-container">
        <h1 className="cart-heading">Your Card is Empty</h1>
        <p className="cart-p">
          Items you select will be shown inside this dashboard pipeline manifest
        </p>
      </div>
    );
  };

  const cartList = () => {
    return (
      <ul className="cart-items-list">
        {cart.map((eachObj) => (
          <li className="cart-item-row">
            <img
              src={eachObj.images[0]}
              alt={eachObj.title}
              className="cart-item-img"
            />
            <div className="cart-item-details">
              <h3 className="cart-item-title">{eachObj.title}</h3>
              <p className="cart-item-brand">by {eachObj.brand}</p>
            </div>
            <div className="cart-item-quantity">
              <span>QTY: {eachObj.quantity}</span>
            </div>
            <div className="cart-item-price">
              <span>₹ {eachObj.price * eachObj.quantity}</span>
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      <Navbar />
      <div className="cart-box">
        {cart.length == 0 ? emptyCartContainer() : cartList()}
      </div>
    </>
  );
};

export default Cart;
