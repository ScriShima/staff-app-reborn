/**
 * AddNewSale reducer
 */
import produce from 'immer';
import {
  FILL_SALE_PAYLOAD,
  //
  PROCESS_CART_ITEMS,
  PROCESS_CART_ITEMS_SUCCESS,
  PROCESS_CART_ITEMS_ERROR,
  //
  PROCESS_CART_GENERIC,
  PROCESS_CART_GENERIC_SUCCESS,
  PROCESS_CART_GENERIC_ERROR,
  //
  CLOSE_MODAL,
  //
  CLEAN_UP,
} from './constants';

export const initialState = {
  payload: {},
  loading: false,
  error: false,
  paymentPayload: {},
  isPaymentModalOpen: false,
};

/* eslint-disable default-case, no-param-reassign */
const addNewSaleReducer = produce((draft, action) => {
  switch (action.type) {
    case FILL_SALE_PAYLOAD:
      draft.payload = action.payload;
      break;

    case PROCESS_CART_ITEMS:
      draft.loading = true;
      draft.error = false;
      break;
    case PROCESS_CART_ITEMS_SUCCESS:
      draft.paymentPayload = action.paymentData;
      draft.isPaymentModalOpen = true;
      draft.loading = false;
      draft.error = false;
      break;
    case PROCESS_CART_ITEMS_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;

    case PROCESS_CART_GENERIC:
      draft.loading = true;
      draft.error = false;
      break;
    case PROCESS_CART_GENERIC_SUCCESS:
      draft.paymentPayload = action.paymentData;
      draft.loading = false;
      draft.error = false;
      break;
    case PROCESS_CART_GENERIC_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;

    case CLOSE_MODAL:
      draft.isPaymentModalOpen = false;
      break;

    case CLEAN_UP:
      console.log('CLEAN_UP2', 'dslkdslkdslkdslksdlk');

      draft = initialState;

      break;
  }
}, initialState);
export default addNewSaleReducer;
