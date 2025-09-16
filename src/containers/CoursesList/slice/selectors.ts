import { createSelector } from 'reselect';
import { RootState } from 'types';
import { initialState } from './reducer';

/**
 * Direct selector to the CoursesList state domain
 */

const selectDomain = (state: RootState) => state.coursesList || initialState;

/**
 * Other specific selectors
 */

export const selectCourses = createSelector(
  [selectDomain],
  (substate) => substate.courses,
);

export const selectError = createSelector(
  [selectDomain],
  (substate) => substate.error,
);

export const selectLoading = createSelector(
  [selectDomain],
  (substate) => substate.loading,
);

export const selectCoursesList = createSelector(
  [selectDomain],
  (substate) => substate.coursesList,
);
export const selectLoadingCoursesList = createSelector(
  [selectDomain],
  (substate) => substate.coursesListLoading,
);

export const selectModuleCourse = createSelector(
  [selectDomain],
  (substate) => substate.coursesModule,
);

export const selectModuleCourseLoading = createSelector(
  [selectDomain],
  (substate) => substate.coursesModuleLoading,
);

export const selectStaffModuleCourse = createSelector(
  [selectDomain],
  (substate) => substate.staffCoursesModules,
);

export const selectStaffModuleLoading = createSelector(
  [selectDomain],
  (substate) => substate.staffCoursesModulesLoading,
);

export const selectCourseCategory = createSelector(
  [selectDomain],
  (substate) => substate.selectedCourseCategory,
);
