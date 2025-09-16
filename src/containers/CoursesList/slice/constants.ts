/**
 *
 */
const scope = 'src/containers/CoursesList';

/*** */
export const WebService = {
  GET_COURSES: 'get_staff_client_booking_courses',
  GET_COURSES_LIST: 'get_staff_courses',
  GET_MODULES_COURSES: 'get_staff_courses_modules',
  GET_STAFF_MODULES_COURSES: 'get_staff_courses_modules_courses',
};

/*** */
export const GET_COURSES = `${scope}/GET_COURSES`;
export const GET_COURSES_SUCCESS = `${scope}/GET_COURSES_SUCCESS`;
export const GET_COURSES_ERROR = `${scope}/GET_COURSES_ERROR`;

export const GET_COURSES_LIST = `${scope}/GET_COURSES`;
export const GET_COURSES_LIST_SUCCESS = `${scope}/GET_COURSES_LIST_SUCCESS`;
export const GET_COURSES_LIST_ERROR = `${scope}/GET_COURSES_LIST_ERROR`;

export const GET_MODULES_COURSES = `${scope}/GET_MODULES_COURSES`;
export const GET_MODULES_COURSES_SUCCESS = `${scope}/GET_MODULES_COURSES_SUCCESS`;
export const GET_MODULES_COURSES_ERROR = `${scope}/GET_MODULES_COURSES_ERROR`;

export const GET_STAFF_MODULES_COURSES = `${scope}/GET_STAFF_MODULES_COURSES`;
export const GET_STAFF_MODULES_COURSES_SUCCESS = `${scope}/GET_STAFF_MODULES_COURSES_SUCCESS`;
export const GET_STAFF_MODULES_COURSES_ERROR = `${scope}/GET_STAFF_MODULES_COURSES_ERROR`;

export const ADD_SELECTED_COURSE_CATEGORY = `${scope}/ADD_COURSE_CATEGORY`;
export const DELETE_SELECTED_COURSE_CATEGORY = `${scope}/DELETE_COURSE_CATEGORY`;

export const CLEAR_COURSE = `${scope}/CLEAR_COURSE`;
