/**
 *
 */
const scope = 'src/containers/StaffList';

/*** */
export const WebService = {
  GET_STAFF: 'get_staff_list',
  UPDATE_STAFF_BUSINESS_DETAILS: 'update_staff',
  ADD_STAFF: 'add_staff_member',
};

/*** */
export const TOGGLE_STAFF_FILTER = `${scope}/TOGGLE_STAFF_FILTER`;

/*** */
export const GET_STAFF = `${scope}/GET_STAFF`;
export const GET_STAFF_SUCCESS = `${scope}/GET_STAFF_SUCCESS`;
export const GET_STAFF_ERROR = `${scope}/GET_STAFF_ERROR`;

export const UPDATE_STAFF_BUSINESS_DETAILS = `${scope}/UPDATE_STAFF_BUSINESS_DETAILS`;
export const UPDATE_STAFF_BUSINESS_DETAILS_SUCCESS = `${scope}/UPDATE_STAFF_BUSINESS_DETAILS_SUCCESS`;
export const UPDATE_STAFF_BUSINESS_DETAILS_ERROR = `${scope}/UPDATE_STAFF_BUSINESS_DETAILS_ERROR`;

export const ADD_STAFF = `${scope}/ADD_STAFF`;
export const ADD_STAFF_SUCCESS = `${scope}/ADD_STAFF_SUCCESS`;
export const ADD_STAFF_ERROR = `${scope}/ADD_STAFF_ERROR`;

/*** */
export const SET_STAFF_ID = `${scope}/SET_STAFF_ID`;
