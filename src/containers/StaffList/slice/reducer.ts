/*
 *
 * AppointmentsList reducer
 *
 */

import produce from 'immer';
import {
  GET_STAFF,
  GET_STAFF_SUCCESS,
  GET_STAFF_ERROR,
  UPDATE_STAFF_BUSINESS_DETAILS,
  UPDATE_STAFF_BUSINESS_DETAILS_SUCCESS,
  UPDATE_STAFF_BUSINESS_DETAILS_ERROR,
  ADD_STAFF,
  ADD_STAFF_SUCCESS,
  ADD_STAFF_ERROR,
  //
  TOGGLE_STAFF_FILTER,
  SET_STAFF_ID,
  GET_STAFF_MARKETING_SOURCES,
} from './constants';
import { StaffListState } from './types';

export const initialState: StaffListState = {
  loading: false,
  error: false,
  staffList: [],
  staffFilterShown: false,
  selectedStaffId: 'all',
};

/* eslint-disable default-case, no-param-reassign */
const appointmentsListReducer = produce((draft, action) => {
  switch (action.type) {
    case TOGGLE_STAFF_FILTER:
      draft.staffFilterShown = !draft.staffFilterShown;
      break;
    case SET_STAFF_ID:
      draft.selectedStaffId = action.staffId;
      break;

    case GET_STAFF:
      draft.loading = true;
      draft.staffList = [];
      break;
    case GET_STAFF_SUCCESS:
      draft.loading = false;
      draft.staffList = action.staffList;
      break;
    case GET_STAFF_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;

    case UPDATE_STAFF_BUSINESS_DETAILS:
      draft.loading = true;
      break;
    case UPDATE_STAFF_BUSINESS_DETAILS_SUCCESS:
      draft.loading = false;
      break;
    case UPDATE_STAFF_BUSINESS_DETAILS_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case ADD_STAFF:
      draft.loading = true;
      break;
    case ADD_STAFF_SUCCESS:
      draft.loading = false;
      break;
    case ADD_STAFF_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
  }
}, initialState);

export default appointmentsListReducer;
