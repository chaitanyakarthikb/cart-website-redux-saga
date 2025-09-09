import React, { useState } from "react";
import CartItem from "./CartItem";
import { useDispatch, useSelector } from "react-redux";
import { emptyCart } from "../actions/cartActions";

const Cart = () => {
  let totalCost = 200;

  const cartData = useSelector((state) => state?.cartReducer);

  let cartMap = new Map();

  cartData.map((item) => {
    if (cartMap.has(item.id)) {
      cartMap.set(item.id, cartMap.get(item.id) + 1);
    } else {
      cartMap.set(item.id, 1);
    }
  });
  const dispatch = useDispatch();

  const handleClearCart = () => {
    dispatch(emptyCart());
  };

  const handleBackToShopping = () => {
    window.location.href = "/";
  };

  return (
    <div className="cart--container">
      {cartData?.length === 0 ? <h1>Cart Empty...</h1> : <h1>Your Cart</h1>}
      <div className="cart--items--container">
        {cartData?.map((item) => {
          let id = item.id;
          let quantity;
          if (cartMap.has(id)) {
            quantity = cartMap.get(id);
            cartMap.delete(id);
            return <CartItem item={item} quantity={quantity && quantity} />;
          }
        })}
      </div>

      <hr></hr>
      <div className="totalCost">Total : ${totalCost}</div>
      <button onClick={handleBackToShopping} className="back-to-shopping-btn">
        Back To Shopping
      </button>
      <button onClick={handleClearCart} className="back-to-shopping-btn danger">
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
