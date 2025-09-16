import { AnyAction } from 'redux';
import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';

import {
  getCoursesErrorAction,
  getCoursesListErrorActions,
  getCoursesListModulesActions,
  getCoursesListModulesErrorActions,
  getCoursesListModulesSuccessActions,
  getCoursesListSuccessActions,
  getCoursesSuccessAction,
  getStaffModulesCoursesErrorAction,
  getStaffModulesCoursesSuccessAction,
} from './actions';

import {
  GET_COURSES,
  GET_COURSES_LIST,
  GET_MODULES_COURSES,
  GET_STAFF_MODULES_COURSES,
  WebService,
} from './constants';
import { request } from 'utils';

export function* getCourses({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_COURSES, {
        ...payload,
        skip_null_installments: 1,
      });
    });

    yield put(getCoursesSuccessAction(response.data?.courses));
  } catch (error) {
    yield put(getCoursesErrorAction(error));
  }
}

export function* getCoursesList() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_COURSES_LIST, {});
    });
    yield put(getCoursesListSuccessActions(response.data));
  } catch (error) {
    yield put(getCoursesListErrorActions(error));
  }
}

export function* getModulesCourses({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_MODULES_COURSES, {
        ...payload,
      });
    });
    yield put(getCoursesListModulesSuccessActions(response.data));
  } catch (error) {
    yield put(getCoursesListModulesErrorActions(error));
  }
}

export function* getStaffCoursesModules({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_STAFF_MODULES_COURSES, {
        ...payload,
      });
    });
    yield put(getStaffModulesCoursesSuccessAction(response.data));
  } catch (error) {
    yield put(getStaffModulesCoursesErrorAction(error));
  }
}

// Individual exports for testing
export default function* coursesListSaga() {
  // See example in containers/HomePage/saga.js
  yield takeLatest(GET_COURSES, getCourses);
  yield takeLatest(GET_COURSES_LIST, getCoursesList);
  yield takeLatest(GET_MODULES_COURSES, getModulesCourses);
  yield takeLatest(GET_STAFF_MODULES_COURSES, getStaffCoursesModules);
}
