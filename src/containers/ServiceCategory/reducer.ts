/*
 *
 * AddCategory reducer
 *
 */

import produce from 'immer';
import {
  //
  ADD_SERVICE_CATEGORY,
  ADD_SERVICE_CATEGORY_SUCCESS,
  ADD_SERVICE_CATEGORY_ERROR,
  //
  GET_SERVICE_SECTIONS,
  GET_SERVICE_SECTIONS_SUCCESS,
  GET_SERVICE_SECTIONS_ERROR,
} from './constants';

export const initialState = {
  serviceSectionsList: [],
  loading: false,
  error: false,
};

/* eslint-disable default-case, no-param-reassign */
const addCategoryReducer = produce((draft, action) => {
  switch (action.type) {
    case ADD_SERVICE_CATEGORY:
      draft.loading = true;
      draft.error = false;
      break;
    case ADD_SERVICE_CATEGORY_SUCCESS:
      draft.loading = false;
      draft.error = false;
      break;
    case ADD_SERVICE_CATEGORY_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case GET_SERVICE_SECTIONS:
      draft.loading = true;
      draft.error = false;
      break;
    case GET_SERVICE_SECTIONS_SUCCESS:
      draft.serviceSectionsList = action.serviceSectionsList;
      draft.loading = false;
      draft.error = false;
      break;
    case GET_SERVICE_SECTIONS_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
  }
}, initialState);

export default addCategoryReducer;
