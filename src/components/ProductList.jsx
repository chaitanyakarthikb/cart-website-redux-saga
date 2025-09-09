import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../actions/productActions";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  const stateDataFromStore = useSelector(
    (state) => state.productReducer.products
  );
  return (
    <>
      <h1 className="productListHeading">Product List component</h1>
      <div className="product--card--container">
        {stateDataFromStore?.map((product) => (
          <ProductCard product={product} />
        ))}
      </div>
    </>
  );
};

export default ProductList;
