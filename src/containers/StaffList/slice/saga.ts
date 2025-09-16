import { AnyAction } from 'redux';
import { call, takeLatest, put } from 'redux-saga/effects';

import {
  addStaffErrorAction,
  addStaffSuccessAction,
  getStaffErrorAction,
  getStaffSuccessAction,
  updateStaffBusinessDetailsErrorAction,
  updateStaffBusinessDetailsSuccessAction,
} from './actions';

import {
  ADD_STAFF,
  GET_STAFF,
  UPDATE_STAFF_BUSINESS_DETAILS,
  WebService,
} from './constants';
import { request } from 'utils';

export function* getStaff({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_STAFF, {
        ...payload,
      });
    });
    yield put(getStaffSuccessAction(response.data));
  } catch (error) {
    yield put(getStaffErrorAction(error));
  }
}

export function* updateStaffBusinessDetails({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_STAFF_BUSINESS_DETAILS, {
        ...payload,
      });
    });

    yield put(updateStaffBusinessDetailsSuccessAction());
  } catch (error) {
    yield put(updateStaffBusinessDetailsErrorAction(error));
  }
}

export function* addStaff({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.ADD_STAFF, {
        ...payload,
      });
    });
    yield put(addStaffSuccessAction());
  } catch (error) {
    yield put(addStaffErrorAction(error));
  }
}

// Individual exports for testing
export default function* staffListSaga() {
  // See example in containers/HomePage/saga.js
  yield takeLatest(GET_STAFF, getStaff);
  yield takeLatest(ADD_STAFF, addStaff);

  yield takeLatest(UPDATE_STAFF_BUSINESS_DETAILS, updateStaffBusinessDetails);
}
