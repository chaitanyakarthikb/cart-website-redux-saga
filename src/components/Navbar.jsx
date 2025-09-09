import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  let number = 10;
  const cartData = useSelector((state) => state?.cartReducer);
  return (
    <header>
      <div className="left">
        <h1>Shopping Cart</h1>
      </div>

      <div className="right">
        <Link className="link" to={"/"}>
          <h3>Home</h3>
        </Link>

        <Link className="link" to={"/cart"}>
          <h3>Cart{`(${cartData?.length})`}</h3>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
