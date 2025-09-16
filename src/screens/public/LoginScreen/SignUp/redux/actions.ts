import { FILL_FORM, SIGNUP_CLIENT, SIGNUP_CLIENT_SUCCESS, SIGNUP_CLIENT_ERROR, CLEAN_UP } from './constants'

export function fillFormAction(payload) {
  return { type: FILL_FORM, payload }
}

export function signUpAction() {
  return { type: SIGNUP_CLIENT }
}

export function signUpSuccessAction() {
  return { type: SIGNUP_CLIENT_SUCCESS }
}

export function signUpErrorAction(error) {
  return { type: SIGNUP_CLIENT_ERROR, error }
}

export function cleanUpAction(payload) {
  return { type: CLEAN_UP }
}