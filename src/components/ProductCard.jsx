import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../actions/cartActions";

const ProductCard = (props) => {
  const product = props.product;
  const dispatch = useDispatch();

  const getProductTitle = (title) => {
    if (title && title.length > 30) {
      let temp = title.substring(0, 30);
      return temp + "...";
    }

    return title;
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };
  return (
    <div className="product-card">
      <img src={product.image} alt="Image title" />
      <p className="product--heading">{getProductTitle(product.title)}</p>
      <h3>Price : ${product.price}</h3>
      <button onClick={() => handleAddToCart(product)}>Add To Cart</button>
    </div>
  );
};

export default ProductCard;
