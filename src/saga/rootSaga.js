import { all } from "redux-saga/effects";
import { actionWatcher } from "./productSaga";
import { cartSaga } from "./cartSaga";

export default function* rootSaga(){
 yield all(
  [
    actionWatcher(),
    cartSaga()
  ]
 );
}