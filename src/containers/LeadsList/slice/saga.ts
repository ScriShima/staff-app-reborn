import { AnyAction } from 'redux';
import { call, takeLatest, put, takeEvery, select } from 'redux-saga/effects';

import { GET_LEADS, GET_SEARCH_LEADS, WebService } from './constants';
import { request } from 'utils';
import { selectLimit, selectOffset } from './selectors';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import {
  getLeadsErrorAction,
  getLeadsSearchErrorAction,
  getLeadsSearchSuccessAction,
  getLeadsSuccessAction,
} from './actions';

export function* getLeads({ payload }: AnyAction) {
  const offset: number = yield select(selectOffset);
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_LEADS, {
        offset: offset,
        limit: 10,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getLeadsSuccessAction(response.data));
    } else {
      yield put(getLeadsErrorAction(response.message));
      yield put(
        showAlertAction({
          title: response.message,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
    }
  } catch (error) {
    console.log('response (error): ', error);
    yield put(getLeadsErrorAction(error));
  }
}

export function* getLeadsSearch({ payload }: AnyAction) {
  const offset: number = yield select(selectOffset);
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_LEADS_SEARCH, {
        ...payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response?.type)) {
      yield put(getLeadsSearchSuccessAction(response.data));
    } else {
      yield put(getLeadsSearchErrorAction(response.message));
      yield put(
        showAlertAction({
          title: response.message,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
    }
  } catch (error) {
    console.log('response (error):this ', error);
    yield put(getLeadsErrorAction(error));
  }
}

export default function* staffListSage() {
  yield takeLatest(GET_LEADS, getLeads);
  yield takeLatest(GET_SEARCH_LEADS, getLeadsSearch);
}
