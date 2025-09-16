import { OPEN_MODAL, CLOSE_MODAL, FILL_PAYLOAD,
  ADD_PAYMENT_METHOD, ADD_PAYMENT_METHOD_SUCCESS, ADD_PAYMENT_METHOD_ERROR,
  DELETE_PAYMENT_METHOD, DELETE_PAYMENT_METHOD_SUCCESS, DELETE_PAYMENT_METHOD_ERROR,
  MODIFY_PAYMENT_METHOD, MODIFY_PAYMENT_METHOD_SUCCESS, MODIFY_PAYMENT_METHOD_ERROR,
} from './constants'

export function openModalAction(payload) {
  return { type: OPEN_MODAL, payload }
}

export function closeModalAction() {
  return { type: CLOSE_MODAL }
}

export function fillPayloadAction(payload) {
  return { type: FILL_PAYLOAD, payload }
}

export function addPaymentMethodAction(payload) {
  return { type: ADD_PAYMENT_METHOD, payload }
}

export function addPaymentMethodSuccessAction(paymentMethod) {
  return { type: ADD_PAYMENT_METHOD_SUCCESS, paymentMethod }
}

export function addPaymentMethodErrorAction(error) {
  return { type: ADD_PAYMENT_METHOD_ERROR, error }
}

export function deletePaymentMethodAction(payload) {
  return { type: DELETE_PAYMENT_METHOD, payload }
}

export function deletePaymentMethodSuccessAction(paymentMethod) {
  return { type: DELETE_PAYMENT_METHOD_SUCCESS, paymentMethod }
}

export function deletePaymentMethodErrorAction(error) {
  return { type: DELETE_PAYMENT_METHOD_ERROR, error }
}

export function modifyPaymentMethodAction(payload) {
  return { type: MODIFY_PAYMENT_METHOD, payload }
}

export function modifyPaymentMethodSuccessAction(paymentMethod) {
  return { type: MODIFY_PAYMENT_METHOD_SUCCESS, paymentMethod }
}

export function modifyPaymentMethodErrorAction(error) {
  return { type: MODIFY_PAYMENT_METHOD_ERROR, error }
}