import { ADD_TO_CART, EMPTY_CART, REMOVE_CART_ITEM, UPDATE_CART } from "../constants"

export const addToCart = (product)=>{
  return {
    type : ADD_TO_CART,
    payload : product
  }
}

export const emptyCart = ()=>{
  return {
    type : EMPTY_CART,
  }
}

export const updateCart = (payload)=>{
  return {
    type : UPDATE_CART,
    payload : payload
  }
}

export const removeCartItem = (item)=>{
  return{
    type: REMOVE_CART_ITEM,
    payload:item,
  }
}