/**
 *
 */

import {
  GET_STAFF,
  GET_STAFF_SUCCESS,
  GET_STAFF_ERROR,
  ADD_STAFF,
  ADD_STAFF_SUCCESS,
  ADD_STAFF_ERROR,
  UPDATE_STAFF_BUSINESS_DETAILS,
  UPDATE_STAFF_BUSINESS_DETAILS_SUCCESS,
  UPDATE_STAFF_BUSINESS_DETAILS_ERROR,
  //
  TOGGLE_STAFF_FILTER,
  //
  SET_STAFF_ID,
} from './constants';

/*** */
export function getStaffAction(payload: any) {
  return { type: GET_STAFF, payload };
}
export function getStaffSuccessAction(staffList: any) {
  return { type: GET_STAFF_SUCCESS, staffList };
}
export function getStaffErrorAction(error: any) {
  return { type: GET_STAFF_ERROR, error };
}

/*** */
export function updateStaffBusinessDetailsAction(payload: any) {
  return { type: UPDATE_STAFF_BUSINESS_DETAILS, payload };
}
export function updateStaffBusinessDetailsSuccessAction() {
  return { type: UPDATE_STAFF_BUSINESS_DETAILS_SUCCESS };
}
export function updateStaffBusinessDetailsErrorAction(error: any) {
  return { type: UPDATE_STAFF_BUSINESS_DETAILS_ERROR, error };
}

/*** */
export function addStaffAction(payload: any) {
  return { type: ADD_STAFF, payload };
}
export function addStaffSuccessAction() {
  return { type: ADD_STAFF_SUCCESS };
}
export function addStaffErrorAction(error: any) {
  return { type: ADD_STAFF_ERROR, error };
}

/*** */
export function setStaffIdAction(staffId: string) {
  return { type: SET_STAFF_ID, staffId };
}

/*** */

export function toggleStaffFilterAction() {
  return { type: TOGGLE_STAFF_FILTER };
}
