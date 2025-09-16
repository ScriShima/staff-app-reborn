import produce from 'immer';
import {
  FILL_FORM,
  SIGNUP_CLIENT,
  SIGNUP_CLIENT_SUCCESS,
  SIGNUP_CLIENT_ERROR,
  CLEAN_UP,
} from './constants';

export const initialState = {
  payload: {},
  loading: false,
  error: false,
};

/* eslint-disable default-case, no-param-reassign */
const staffRegisterReducer = produce((draft, action) => {
  switch (action.type) {
    case FILL_FORM:
      console.log(action);
      draft.payload = action.payload;
      break;
    case SIGNUP_CLIENT:
      draft.loading = true;
      draft.error = false;
      break;
    case SIGNUP_CLIENT_SUCCESS:
      draft.loading = false;
      draft.error = false;
      break;
    case SIGNUP_CLIENT_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case CLEAN_UP:
      Object.keys(initialState).forEach((key) => {
        draft[key] = initialState[key];
      });
      break;
  }
}, initialState);

export default staffRegisterReducer;
