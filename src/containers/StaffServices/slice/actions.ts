/**
 *
 */

import {
  GET_STAFF_ACCESS_SERVICES,
  GET_STAFF_ACCESS_SERVICES_SUCCESS,
  GET_STAFF_ACCESS_SERVICES_ERROR,
  GET_STAFF_ACCESS_SERVICES_CHECKED,
  GET_STAFF_ACCESS_SERVICES_CHECKED_SUCCESS,
  GET_STAFF_ACCESS_SERVICES_CHECKED_ERROR,
  UPDATE_STAFF_ACCESS_SERVICES,
  UPDATE_STAFF_ACCESS_SERVICES_SUCCESS,
  UPDATE_STAFF_ACCESS_SERVICES_ERROR,
  REMOVE_STAFF_ACCESS_SERVICES,
  REMOVE_STAFF_ACCESS_SERVICES_SUCCESS,
  REMOVE_STAFF_ACCESS_SERVICES_ERROR,
} from './constants';

/*** */
export function getStaffAction(payload: any) {
  return { type: GET_STAFF_ACCESS_SERVICES, payload };
}
export function getStaffSuccessAction(staffServices: any) {
  return { type: GET_STAFF_ACCESS_SERVICES_SUCCESS, staffServices };
}
export function getStaffErrorAction(error: any) {
  return { type: GET_STAFF_ACCESS_SERVICES_ERROR, error };
}
/*** */
export function getStaffCheckedAction(payload: any) {
  return { type: GET_STAFF_ACCESS_SERVICES_CHECKED, payload };
}
export function getStaffCheckedASuccessAction(staffServices: any) {
  return { type: GET_STAFF_ACCESS_SERVICES_CHECKED_SUCCESS, staffServices };
}
export function getStaffCheckedAErrorAction(error: any) {
  return { type: GET_STAFF_ACCESS_SERVICES_CHECKED_ERROR, error };
}

/*** */
export function addStaffAclAction(payload: any) {
  return { type: UPDATE_STAFF_ACCESS_SERVICES, payload };
}
export function addStaffAclSuccessAction() {
  return { type: UPDATE_STAFF_ACCESS_SERVICES_SUCCESS };
}
export function addStaffAclErrorAction(error: any) {
  return { type: UPDATE_STAFF_ACCESS_SERVICES_ERROR, error };
}

export function removeStaffAclAction(payload: any) {
  return { type: REMOVE_STAFF_ACCESS_SERVICES, payload };
}
export function removeStaffAclSuccessAction() {
  return { type: REMOVE_STAFF_ACCESS_SERVICES_SUCCESS };
}
export function removeStaffAclErrorAction(error: any) {
  return { type: REMOVE_STAFF_ACCESS_SERVICES_ERROR, error };
}
