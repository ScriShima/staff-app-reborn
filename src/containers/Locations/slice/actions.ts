/**
 *
 */

import {
  GET_LOCATIONS,
  GET_LOCATIONS_SUCCESS,
  GET_LOCATIONS_ERROR,
  UPDATE_LOCATION,
  UPDATE_LOCATION_SUCCESS,
  UPDATE_LOCATION_ERROR,
} from './constants';

/*** */
export function getLocationAction(payload: any) {
  return { type: GET_LOCATIONS, payload };
}
export function getLocationSuccessAction(locations: any) {
  return { type: GET_LOCATIONS_SUCCESS, locations };
}
export function getLocationErrorAction(error: any) {
  return { type: GET_LOCATIONS_ERROR, error };
}

/*** */
export function updateLocationAction(payload: any) {
  return { type: UPDATE_LOCATION, payload };
}
export function updateLocationSuccessAction() {
  return { type: UPDATE_LOCATION_SUCCESS };
}
export function updateLocationErrorAction(error: any) {
  return { type: UPDATE_LOCATION_ERROR, error };
}
