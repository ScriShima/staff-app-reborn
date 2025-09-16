/*
 *
 * AppointmentsList reducer
 *
 */

import produce from 'immer';
import {
  GET_STAFF_SHIFTS,
  GET_STAFF_SHIFTS_SUCCESS,
  GET_STAFF_SHIFTS_ERROR,
  UPDATE_STAFF_SHIFT,
  UPDATE_STAFF_SHIFT_SUCCESS,
  UPDATE_STAFF_SHIFT_ERROR,
} from './constants';
import { StaffShiftsState } from './types';

export const initialState: StaffShiftsState = {
  loading: false,
  error: false,
  staffShifts: [],
};

/* eslint-disable default-case, no-param-reassign */
const staffShiftsReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_STAFF_SHIFTS:
      // draft.loading = true;
      draft.staffShifts = [];
      break;
    case GET_STAFF_SHIFTS_SUCCESS:
      // draft.loading = false;
      draft.staffShifts = action.staffShifts;
      break;
    case GET_STAFF_SHIFTS_ERROR:
      // draft.loading = false;
      draft.error = action.error;
      break;

    case UPDATE_STAFF_SHIFT:
      draft.loading = true;
      break;
    case UPDATE_STAFF_SHIFT_SUCCESS:
      draft.loading = false;
      break;
    case UPDATE_STAFF_SHIFT_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
  }
}, initialState);

export default staffShiftsReducer;
