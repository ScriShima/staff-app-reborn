import produce from 'immer';
import { AnyAction } from 'redux';
import {
  ADD_SELECTED_COURSE_CATEGORY,
  CLEAR_COURSE,
  DELETE_SELECTED_COURSE_CATEGORY,
  GET_COURSES,
  GET_COURSES_ERROR,
  GET_COURSES_LIST,
  GET_COURSES_LIST_ERROR,
  GET_COURSES_LIST_SUCCESS,
  GET_COURSES_SUCCESS,
  GET_MODULES_COURSES,
  GET_MODULES_COURSES_ERROR,
  GET_MODULES_COURSES_SUCCESS,
  GET_STAFF_MODULES_COURSES,
  GET_STAFF_MODULES_COURSES_ERROR,
  GET_STAFF_MODULES_COURSES_SUCCESS,
} from './constants';
import { CoursesListState } from './types';

export const initialState: CoursesListState = {
  error: false,
  coursesListError: false,
  coursesModuleError: false,
  coursesListLoading: false,
  coursesModuleLoading: false,
  loading: false,
  staffCoursesModulesError: false,
  staffCoursesModulesLoading: false,
  courses: [],
  coursesList: [],
  coursesModule: [],
  staffCoursesModules: [],
  selectedCourseCategory: [],
};

const coursesListReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_COURSES:
      draft.loading = true;
      break;
    case GET_COURSES_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case GET_COURSES_SUCCESS:
      draft.loading = false;
      draft.courses = action.courses;
      break;
    case GET_COURSES_LIST:
      draft.coursesListLoading = true;
      break;
    case GET_COURSES_LIST_SUCCESS:
      draft.coursesListLoading = false;
      draft.coursesList = action.coursesList;
      break;
    case GET_COURSES_LIST_ERROR:
      draft.coursesListLoading = false;
      draft.coursesListError = action.coursesListError;
    case GET_MODULES_COURSES:
      draft.coursesModuleLoading = true;
      break;
    case GET_MODULES_COURSES_SUCCESS:
      draft.coursesModuleLoading = false;
      draft.coursesModule = action.coursesModule;
      break;
    case GET_MODULES_COURSES_ERROR:
      draft.coursesModuleLoading = false;
      draft.coursesModuleError = action.coursesModuleError;
      break;
    case GET_STAFF_MODULES_COURSES:
      draft.staffCoursesModulesLoading = true;
      break;
    case GET_STAFF_MODULES_COURSES_SUCCESS:
      draft.staffCoursesModules = action.staffCoursesModules;
      draft.staffCoursesModulesLoading = false;
      break;
    case GET_STAFF_MODULES_COURSES_ERROR:
      draft.staffCoursesModulesLoading = false;
      draft.staffCoursesModulesError = action.staffCoursesModulesError;
      break;
    case ADD_SELECTED_COURSE_CATEGORY:
      draft.selectedCourseCategory.push(action.selectedCourse);
      break;
    case DELETE_SELECTED_COURSE_CATEGORY:
      draft.selectedCourseCategory = draft.selectedCourseCategory.filter(
        (item, indx) => indx !== action.index,
      );
      break;
    case CLEAR_COURSE:
      draft.selectedCourseCategory = [];
      break;
  }
}, initialState);

export default coursesListReducer;
