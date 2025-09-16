/**
 *
 */
const scope = 'src/containers/StaffList';

/*** */
export const WebService = {
  GET_STAFF_SHIFTS: 'get_staff_shifts',
  UPDATE_STAFF_SHIFT: 'update_staff_shift',
};

/*** */
export const TOGGLE_STAFF_FILTER = `${scope}/TOGGLE_STAFF_FILTER`;

/*** */
export const GET_STAFF_SHIFTS = `${scope}/GET_STAFF_SHIFTS`;
export const GET_STAFF_SHIFTS_SUCCESS = `${scope}/GET_STAFF_SHIFTS_SUCCESS`;
export const GET_STAFF_SHIFTS_ERROR = `${scope}/GET_STAFF_SHIFTS_ERROR`;

export const UPDATE_STAFF_SHIFT = `${scope}/UPDATE_STAFF_SHIFT`;
export const UPDATE_STAFF_SHIFT_SUCCESS = `${scope}/UPDATE_STAFF_SHIFT_SUCCESS`;
export const UPDATE_STAFF_SHIFT_ERROR = `${scope}/UPDATE_STAFF_SHIFT_ERROR`;

/*** */
export const SET_STAFF_ID = `${scope}/SET_STAFF_ID`;
