/**
 *
 */

import {
  GET_STAFF_SHIFTS,
  GET_STAFF_SHIFTS_SUCCESS,
  GET_STAFF_SHIFTS_ERROR,
  UPDATE_STAFF_SHIFT,
  UPDATE_STAFF_SHIFT_SUCCESS,
  UPDATE_STAFF_SHIFT_ERROR,
} from './constants';

/*** */
export function getStaffAction(payload: any) {
  return { type: GET_STAFF_SHIFTS, payload };
}
export function getStaffSuccessAction(staffShifts: any) {
  return { type: GET_STAFF_SHIFTS_SUCCESS, staffShifts };
}
export function getStaffErrorAction(error: any) {
  return { type: GET_STAFF_SHIFTS_ERROR, error };
}

/*** */
export function updateStaffShiftAction(payload: any) {
  return { type: UPDATE_STAFF_SHIFT, payload };
}
export function updateStaffShiftSuccessAction() {
  return { type: UPDATE_STAFF_SHIFT_SUCCESS };
}
export function updateStaffShiftErrorAction(error: any) {
  return { type: UPDATE_STAFF_SHIFT_ERROR, error };
}
