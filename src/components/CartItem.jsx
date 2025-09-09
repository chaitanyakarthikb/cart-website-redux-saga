import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { removeCartItem, updateCart } from "../actions/cartActions";

const CartItem = (props) => {
  let { item, quantity } = props;
  const [val, setVal] = useState(0);
  const [err, setErr] = useState(null);
  const [quantErr, setQuantErr] = useState(false);
  const dispatch = useDispatch();
  const getItemTitle = (title) => {
    if (title.length > 10) {
      return title.substring(0, 10) + "...";
    }
    return title;
  };

  const handleUpdateCartItem = (item) => {
    let obj = {
      item: item,
      quantity: val,
    };

    dispatch(updateCart(obj));
  };

  const handleRemoveCartItem = (item) => {
    dispatch(removeCartItem(item));
  };

  const handleInputChange = (e) => {
    if (parseInt(e.target.value) > 20) {
      // console.log("cannot allow more than 20");
      setQuantErr(true);
    } else {
      setQuantErr(false);
    }
    if (
      e.target.value.charCodeAt(e.target.value.length - 1) >= 48 &&
      e.target.value.charCodeAt(e.target.value.length - 1) <= 57
    ) {
      setErr(false);
      setVal(e.target.value);
    } else {
      setErr(true);
    }

    if (
      e.target.value.length == 0 ||
      e.target.value.charCodeAt(e.target.value.length - 1) === NaN
    ) {
      setErr(false);
    }
  };

  return (
    <div className="cart--item">
      <div className="left--section">
        <img src={item.image} />
        <p className="cart--item--title">{getItemTitle(item.title)}</p>
      </div>

      <div className="right--section">
        <p>Price: ${item.price}</p>
        <div className="buttons">
          <div className="input--para">
            <input min={1} max={9} onChange={(e) => handleInputChange(e)} />
            {err && <span>Only Digits from 1 to 9 are allowed</span>}
            {quantErr && (
              <span>Cannot allow more than 20 units as of now.</span>
            )}
          </div>

          <button
            onClick={() => handleUpdateCartItem(item)}
            className="cart--item--button"
          >
            Update
          </button>
          <button
            onClick={() => handleRemoveCartItem(item)}
            className="cart--item--button"
          >
            Remove
          </button>
        </div>
        <p>Quantity : {quantity}</p>
      </div>
    </div>
  );
};

export default CartItem;
