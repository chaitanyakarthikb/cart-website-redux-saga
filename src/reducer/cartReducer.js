import React from 'react'
import { ADD_TO_CART, EMPTY_CART, REMOVE_CART_ITEM, UPDATE_CART } from '../constants'


const cartReducer = (state=[],action) => {
  switch(action.type){
    case ADD_TO_CART:
      let itemToAdd = action.payload;
      return[...state,itemToAdd];
    case EMPTY_CART:
      return []
    case UPDATE_CART:
      let itemToUpdate = action.payload.item;
      let quantity = action.payload.quantity;

      let cartMap = new Map();
      for(let i = 0;i<state.length;i++){
        let el = state[i].id;
        if(cartMap.has(el)){
          cartMap.set(el,cartMap.get(el)+1);
        }else{
          cartMap.set(el,1);
        }
      }

      if(cartMap.has(itemToUpdate.id)){
        cartMap.set(itemToUpdate.id,quantity);
      }

      let newState = [];

      for(let i = 0;i<state.length;i++){
        let element = state[i];

        if(cartMap.has(element.id)){
          let n = cartMap.get(element.id);

          for(let i = 0;i<n;i++){
            newState.push(element);
          }
          cartMap.delete(element.id);
        }
      }

      return newState;
    case REMOVE_CART_ITEM:
      let itemToRemove = action.payload;
      let itemToRemoveId = itemToRemove.id;
      return state.filter((element)=>element.id!==itemToRemoveId);
    default:
      return state
  }
}

export default cartReducer