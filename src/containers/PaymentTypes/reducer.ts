/*
 *
 *
 */
import produce from 'immer';
import {
  GET_PAYMENT_METHODS,
  GET_PAYMENT_METHODS_ERROR,
  GET_PAYMENT_METHODS_SUCCESS,
} from './constants';

export const initialState = {
  paymentMethods: [],
  loading: false,
  error: false,
};

/* eslint-disable default-case, no-param-reassign */
const paymentTypesReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_PAYMENT_METHODS:
      draft.loading = true;
      draft.error = false;
      break;
    case GET_PAYMENT_METHODS_SUCCESS:
      draft.paymentMethods = action.paymentMethods;
      draft.loading = false;
      draft.error = false;
      break;
    case GET_PAYMENT_METHODS_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;

    // case CLEAN_UP:
    //   Object.keys(initialState).forEach((key) => {
    //     draft[key] = initialState[key];
    //   });
    //   break;
  }
}, initialState);
export default paymentTypesReducer;
