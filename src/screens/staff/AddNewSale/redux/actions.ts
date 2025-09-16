/**
 * AddNewSale Actions
 */

import { AnyAction } from 'redux';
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

export function fillSalePayloadAction(payload) {
  return { type: FILL_SALE_PAYLOAD, payload };
}

export function processCartItemsAction(payload) {
  return { type: PROCESS_CART_ITEMS, payload };
}
export function processCartItemsSuccessAction(paymentData) {
  return { type: PROCESS_CART_ITEMS_SUCCESS, paymentData };
}
export function processCartItemsErrorAction(error) {
  return { type: PROCESS_CART_ITEMS_ERROR, error };
}

//
export function processGenericPaymentAction(payload) {
  return { type: PROCESS_CART_GENERIC, payload };
}
export function processGenericPaymentSuccessAction(paymentData) {
  return { type: PROCESS_CART_GENERIC_SUCCESS, paymentData };
}
export function processGenericPaymentErrorAction(error) {
  return { type: PROCESS_CART_GENERIC_ERROR, error };
}

export function closeModalAction() {
  return { type: CLOSE_MODAL };
}

export function cleanUpAction() {
  return { type: CLEAN_UP };
}
