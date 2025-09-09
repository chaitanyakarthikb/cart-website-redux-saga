import {configureStore} from '@reduxjs/toolkit';
import rootReducer from '../reducer/rootReducer';
import createSagaMiddleware from 'redux-saga';
import { actionWatcher } from '../saga/productSaga';
import { cartSaga } from '../saga/cartSaga';
import rootSaga from '../saga/rootSaga';


const sagaMiddleWare = createSagaMiddleware();

const store = configureStore({
  reducer : rootReducer,
  middleware : ()=>[sagaMiddleWare]
})

sagaMiddleWare.run(rootSaga)
export default store;