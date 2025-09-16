/*
 *
 * AppointmentsList reducer
 *
 */

import produce from 'immer';
import {
  GET_LOCATIONS,
  GET_LOCATIONS_SUCCESS,
  GET_LOCATIONS_ERROR,
  UPDATE_LOCATION,
  UPDATE_LOCATION_SUCCESS,
  UPDATE_LOCATION_ERROR,
} from './constants';
import { LocationState } from './types';

export const initialState: LocationState = {
  loading: false,
  error: false,
  locations: [],
};

/* eslint-disable default-case, no-param-reassign */
const locationsReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_LOCATIONS:
      draft.loading = true;
      draft.locations = [];
      break;
    case GET_LOCATIONS_SUCCESS:
      draft.loading = false;
      draft.locations = action.locations;
      break;
    case GET_LOCATIONS_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;

    case UPDATE_LOCATION:
      draft.loading = true;
      break;
    case UPDATE_LOCATION_SUCCESS:
      draft.loading = false;
      break;
    case UPDATE_LOCATION_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
  }
}, initialState);

export default locationsReducer;
