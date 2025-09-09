import { FETCH_PRODUCTS, FETCH_PRODUCTS_ERROR, FETCH_PRODUCTS_SUCCESS } from "../constants"

export const fetchProducts =()=>{
  return {
    type:FETCH_PRODUCTS
  }
}

export const fetchProductsSuccess = (products)=>{
  return {
    type: FETCH_PRODUCTS_SUCCESS,
    payload : products
  }
}

export const fetchProductsError = (error)=>{
  return {
    type : FETCH_PRODUCTS_ERROR,
    payload : error
  }
}