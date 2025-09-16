import { AnyAction } from 'redux';
import { call, takeLatest, put } from 'redux-saga/effects';

import {
  getStaffErrorAction,
  getStaffSuccessAction,
  updateStaffShiftErrorAction,
  updateStaffShiftSuccessAction,
} from './actions';

import { GET_STAFF_SHIFTS, UPDATE_STAFF_SHIFT, WebService } from './constants';
import { request } from 'utils';

export function* getStaff({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      console.log(payload, 'PAYLOAD');
      return await request.runAction(WebService.GET_STAFF_SHIFTS, {
        ...payload,
      });
    });
    console.log(response, 'RESPONSE');
    yield put(getStaffSuccessAction(response.data));
  } catch (error) {
    yield put(getStaffErrorAction(error));
  }
}

export function* updateStaffShift({ payload }: AnyAction) {
  console.log(payload, 'updateStaffShift');
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_STAFF_SHIFT, {
        ...payload,
      });
    });

    yield put(updateStaffShiftSuccessAction());
  } catch (error) {
    yield put(updateStaffShiftErrorAction(error));
  }
}

// Individual exports for testing
export default function* staffShiftsSaga() {
  // See example in containers/HomePage/saga.js
  yield takeLatest(GET_STAFF_SHIFTS, getStaff);
  yield takeLatest(UPDATE_STAFF_SHIFT, updateStaffShift);
}
