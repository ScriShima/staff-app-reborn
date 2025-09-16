/**
 * AddCategory Actions
 *
 */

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

export function addServiceCategoryAction(payload) {
  return {
    type: ADD_SERVICE_CATEGORY,
    payload,
  };
}
export function addServiceCategorySuccessAction() {
  return {
    type: ADD_SERVICE_CATEGORY_SUCCESS,
  };
}
export function addServiceCategoryErrorAction(error) {
  return {
    type: ADD_SERVICE_CATEGORY_ERROR,
    error,
  };
}

//
export function getServiceSectionsAction() {
  return {
    type: GET_SERVICE_SECTIONS,
  };
}
export function getServiceSectionsSuccessAction(serviceSectionsList) {
  return {
    type: GET_SERVICE_SECTIONS_SUCCESS,
    serviceSectionsList,
  };
}
export function getServiceSectionsErrorAction(error) {
  return {
    type: GET_SERVICE_SECTIONS_ERROR,
    error,
  };
}
