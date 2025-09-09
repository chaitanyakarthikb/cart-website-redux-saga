import React from 'react'
import { FETCH_PRODUCTS, FETCH_PRODUCTS_SUCCESS } from '../constants'

const initialState = {
  errors : null,
  products : [],
}
const productReducer = (state=[],action) => {
  switch(action.type){
    case FETCH_PRODUCTS:
      console.log("INSIDE FETCH PRODUCTS REDUCER")
      return []
    case FETCH_PRODUCTS_SUCCESS:
      return {...state,products:action.payload}
    default:
      return state
  }
}

export default productReducer