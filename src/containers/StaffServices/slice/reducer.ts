/*
 *
 * AppointmentsList reducer
 *
 */

import produce from 'immer';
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
import { StaffServicesState } from './types';

export const initialState: StaffServicesState = {
  loading: false,
  error: false,
  staffServices: [],
  staffServicesChecked: [],
};

/* eslint-disable default-case, no-param-reassign */
const appointmentsListReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_STAFF_ACCESS_SERVICES_CHECKED:
      draft.loading = true;
      draft.staffServicesChecked = [];
      break;
    case GET_STAFF_ACCESS_SERVICES_CHECKED_SUCCESS:
      console.log(
        'GET_STAFF_ACCESS_SERVICES_CHECKED_SUCCESS',
        action.staffServices,
      );
      draft.loading = false;
      draft.staffServicesChecked = action.staffServices;
      break;
    case GET_STAFF_ACCESS_SERVICES_CHECKED_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case GET_STAFF_ACCESS_SERVICES:
      draft.loading = true;
      draft.staffServices = [];
      break;
    case GET_STAFF_ACCESS_SERVICES_SUCCESS:
      draft.loading = false;
      draft.staffServices = action.staffServices;
      break;
    case GET_STAFF_ACCESS_SERVICES_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case REMOVE_STAFF_ACCESS_SERVICES:
      draft.loading = true;
      break;
    case REMOVE_STAFF_ACCESS_SERVICES_SUCCESS:
      draft.loading = false;
      break;
    case REMOVE_STAFF_ACCESS_SERVICES_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;

    case UPDATE_STAFF_ACCESS_SERVICES:
      draft.loading = true;
      break;
    case UPDATE_STAFF_ACCESS_SERVICES_SUCCESS:
      draft.loading = false;
      break;
    case UPDATE_STAFF_ACCESS_SERVICES_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
  }
}, initialState);

export default appointmentsListReducer;
