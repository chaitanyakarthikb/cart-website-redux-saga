import { call, put, takeLatest } from "redux-saga/effects";
import { FETCH_PRODUCTS } from "../constants";
import { fetchProductsError, fetchProductsSuccess } from "../actions/productActions";

// action saga
export function* workerSaga(){

}

function* fetchProducts() {
  try {
    const response = yield call(fetch, "https://fakestoreapi.com/products");
    const data = yield response.json();
    yield put(fetchProductsSuccess(data));
  } catch (error) {
    yield put(fetchProductsError(error));
  }
} 

// watcher saga
export function* actionWatcher(){
  yield takeLatest(FETCH_PRODUCTS,fetchProducts)

}