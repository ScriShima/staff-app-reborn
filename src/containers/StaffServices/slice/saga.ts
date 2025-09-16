import { AnyAction } from 'redux';
import { call, takeLatest, put } from 'redux-saga/effects';

import {
  addStaffAclErrorAction,
  addStaffAclSuccessAction,
  getStaffCheckedAErrorAction,
  getStaffCheckedASuccessAction,
  getStaffErrorAction,
  getStaffSuccessAction,
  removeStaffAclErrorAction,
  removeStaffAclSuccessAction,
  updateStaffBusinessDetailsErrorAction,
  updateStaffBusinessDetailsSuccessAction,
} from './actions';

import {
  GET_STAFF_ACCESS_SERVICES,
  GET_STAFF_ACCESS_SERVICES_CHECKED,
  UPDATE_STAFF_ACCESS_SERVICES,
  WebService,
} from './constants';
import { request } from 'utils';

export function* getStaffChecked({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        WebService.GET_STAFF_ACCESS_SERVICES_CHECKED,
        {
          ...payload,
        },
      );
    });

    yield put(getStaffCheckedASuccessAction(response.data));
  } catch (error) {
    yield put(getStaffCheckedAErrorAction(error));
  }
}

export function* getStaff({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_STAFF_ACCESS_SERVICES, {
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
      return await request.runAction(WebService.UPDATE_STAFF_ACCESS_SERVICES, {
        ...payload,
      });
    });

    yield put(addStaffAclSuccessAction());
  } catch (error) {
    yield put(addStaffAclErrorAction(error));
  }
}

export function* removeStaffBusinessDetails({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.REMOVE_STAFF_ACCESS_SERVICES, {
        ...payload,
      });
    });

    yield put(removeStaffAclSuccessAction());
  } catch (error) {
    yield put(removeStaffAclErrorAction(error));
  }
}

// Individual exports for testing
export default function* staffServicesSaga() {
  // See example in containers/HomePage/saga.js
  yield takeLatest(GET_STAFF_ACCESS_SERVICES, getStaff);
  yield takeLatest(GET_STAFF_ACCESS_SERVICES_CHECKED, getStaffChecked);
  yield takeLatest(UPDATE_STAFF_ACCESS_SERVICES, updateStaffBusinessDetails);
  yield takeLatest(UPDATE_STAFF_ACCESS_SERVICES, removeStaffBusinessDetails);
}
