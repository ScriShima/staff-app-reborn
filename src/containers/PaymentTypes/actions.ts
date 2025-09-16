/**
 *
 */

import {
  GET_PAYMENT_METHODS,
  GET_PAYMENT_METHODS_SUCCESS,
  GET_PAYMENT_METHODS_ERROR,
} from './constants';

export function getPaymentMethodsAction() {
  return {
    type: GET_PAYMENT_METHODS,
  };
}
export function getPaymentMethodsSuccessAction(paymentMethods) {
  return {
    type: GET_PAYMENT_METHODS_SUCCESS,
    paymentMethods,
  };
}
export function getPaymentMethodsErrorAction(error) {
  return {
    type: GET_PAYMENT_METHODS_ERROR,
    error,
  };
}
