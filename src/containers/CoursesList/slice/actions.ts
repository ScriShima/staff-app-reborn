/**
 *
 */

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
import { ICourseCategory } from './types';

/*** */
export function getCoursesAction({
  salon_id,
  client_id,
}: {
  salon_id: string;
  client_id: string;
}) {
  return { type: GET_COURSES, payload: { salon_id, client_id } };
}

export function getCoursesSuccessAction(courses: Array<any>) {
  return { type: GET_COURSES_SUCCESS, courses };
}

export function getCoursesErrorAction(error: any) {
  return { type: GET_COURSES_ERROR, error };
}

export function getCoursesListActions() {
  return { type: GET_COURSES_LIST };
}
export function getCoursesListSuccessActions(coursesList: Array<any>) {
  return { type: GET_COURSES_LIST_SUCCESS, coursesList };
}
export function getCoursesListErrorActions(coursesListError: any) {
  return { type: GET_COURSES_LIST_ERROR, coursesListError };
}

export function getCoursesListModulesActions(payload: any) {
  return { type: GET_MODULES_COURSES, payload };
}
export function getCoursesListModulesSuccessActions(coursesModule: Array<any>) {
  return { type: GET_MODULES_COURSES_SUCCESS, coursesModule };
}
export function getCoursesListModulesErrorActions(coursesListError: any) {
  return { type: GET_MODULES_COURSES_ERROR, coursesListError };
}

export function getStaffModulesCoursesAction(payload: any) {
  return { type: GET_STAFF_MODULES_COURSES, payload };
}
export function getStaffModulesCoursesSuccessAction(staffCoursesModules: any) {
  return { type: GET_STAFF_MODULES_COURSES_SUCCESS, staffCoursesModules };
}
export function getStaffModulesCoursesErrorAction(
  staffCoursesModulesError: any,
) {
  return { type: GET_STAFF_MODULES_COURSES_ERROR, staffCoursesModulesError };
}

export function addSelectedCourseCategoryAction(
  selectedCourse: ICourseCategory,
) {
  return { type: ADD_SELECTED_COURSE_CATEGORY, selectedCourse };
}
export function deleteSelectedCourseCategoryAction(index: any) {
  return { type: DELETE_SELECTED_COURSE_CATEGORY, index };
}

export function clearCourseAction() {
  return { type: CLEAR_COURSE };
}
