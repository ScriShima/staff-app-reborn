import { AnyAction } from 'redux';
import { call, takeLatest, put } from 'redux-saga/effects';

import {
  getLocationErrorAction,
  getLocationSuccessAction,
  updateLocationErrorAction,
  updateLocationSuccessAction,
} from './actions';

import { GET_LOCATIONS, UPDATE_LOCATION, WebService } from './constants';
import { request } from 'utils';

export function* getLocation({ payload }: AnyAction) {
  console.log(payload, 'getLocation');

  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_LOCATIONS, {
        ...payload,
      });
    });
    yield put(getLocationSuccessAction(response.data));
  } catch (error) {
    yield put(getLocationErrorAction(error));
  }
}

export function* updateLocation({ payload }: AnyAction) {
  console.log(payload, 'updateLocation');
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_LOCATION, {
        ...payload,
      });
    });

    yield put(updateLocationSuccessAction());
  } catch (error) {
    yield put(updateLocationErrorAction(error));
  }
}

// Individual exports for testing
export default function* locationsSaga() {
  // See example in containers/HomePage/saga.js
  yield takeLatest(GET_LOCATIONS, getLocation);
  yield takeLatest(UPDATE_LOCATION, updateLocation);
}
