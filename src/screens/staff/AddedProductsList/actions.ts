import { ADD_PRODUCT, DELETE_PRODUCT, INCREASE_QUANTITY, DECREASE_QUANTITY, CLEAN_UP } from './constants'

export function addProductAction(product) {
  return { type: ADD_PRODUCT, product }
}

export function deleteProductAction(index) {
  return { type: DELETE_PRODUCT, index }
}

export function increaseProductAction() {
  return { type: INCREASE_QUANTITY }
}

export function decreaseProductAction() {
  return { type: DECREASE_QUANTITY }
}

export function cleanUpAction() {
  return { type: CLEAN_UP }
}