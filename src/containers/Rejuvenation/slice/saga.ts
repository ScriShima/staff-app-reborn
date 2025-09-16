import { AnyAction } from 'redux';
import {
  call,
  takeLatest,
  put,
  take,
  takeEvery,
  select,
} from 'redux-saga/effects';

import { WebService } from './constants';
import { request } from 'utils';
import { selectClient } from 'containers/CurrentClient/slice/selectors';
import { selectRejuvenationImages } from './selectors';

import {
  getRejuvenationProcedureStart,
  getRejuvenationProcedureSuccess,
  getRejuvenationProcedureError,
  getRejuvenationProductsStart,
  getRejuvenationProductsSuccess,
  getRejuvenationProductsError,
  addRejuvenationProcedureStart,
  addRejuvenationProcedureSuccess,
  addRejuvenationProcedureError,
  deleteRejuvenationStart,
  deleteRejuvenationSuccess,
  deleteRejuvenationError,
  resetRejuvenationProcedure,
  updateRejuvenationProcedureStart,
  updateRejuvenationProcedureSuccess,
  updateRejuvenationProcedureError,
} from './reducer';
import { IClient } from 'containers/CurrentClient/slice/types';
import { goBack } from 'utils/rootNavigation';
import { Toast } from 'react-native-toast-message/lib/src/Toast';

const colorList = [
  '#79D235',
  '#E9230D',
  '#EA53DB',
  '#8F679C',
  '#d5a6bd',
  '#61A264',
  '#22F9F2',
  '#9D0E60',
  '#84DCB4',
  '#6238AA',
  '#F58F16',
  '#B1541A',
  '#A6DEE3',
  '#0CD845',
  '#9D6DFE',
  '#4AE179',
  '#579BA9',
  '#D65695',
  '#85BB6C',
  '#C259B1',
  '#C3CC9D',
  '#056BA0',
  '#ACEE98',
  '#094948',
  '#013415',
  '#0414F6',
  '#D0BE1B',
  '#FBA358',
  '#71655F',
  '#16B35A',
  '#27934B',
  '#282ECC',
  '#B51CAE',
  '#D1CC69',
  '#9A1137',
  '#CCB4CD',
  '#AD22E1',
  '#A265C6',
  '#0690FA',
  '#05A029',
  '#C9DF94',
  '#87A7BA',
  '#695D79',
  '#39A326',
  '#33DAED',
  '#3168C4',
  '#A32D42',
  '#51EDFC',
  '#993991',
  '#3C0BBB',
];

export function* getRejuvenation({ payload }: AnyAction) {
  const client: IClient = yield select(selectClient);
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_REJUVENATION_PROCEDURES, {
        client_id: client.id,
        limit: 3,
        ...payload,
      });
    });
    const rejuvenationImages = yield select(selectRejuvenationImages);
    if (response.data.length > 0) {
      if (rejuvenationImages.length > 0 && payload) {
        const newData = [...rejuvenationImages, ...response.data];
        yield put(getRejuvenationProcedureSuccess(newData));
      } else {
        yield put(getRejuvenationProcedureSuccess(response.data));
      }
    }
  } catch (error) {
    console.log(error);
    yield put(getRejuvenationProcedureError(error));
  }
}

export function* addRejuvenation({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.ADD_REJUVENATION_PROCEDURE, {
        ...payload,
      });
    });
    yield put(addRejuvenationProcedureSuccess(response));
    yield call(getRejuvenation, {});
    yield Toast.show({
      text1: 'Rejuvenation succesfull added!',
      type: 'success',
      visibilityTime: 3000,
    });
    yield goBack();
  } catch (error) {
    yield put(addRejuvenationProcedureError(error));
    yield Toast.show({
      text1: error,
      type: 'error',
      visibilityTime: 3000,
    });
  }
}

export function* getRejuvenationProducts() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        WebService.GET_REJUVENATION_EXISTING_PRODUCTS,
        {},
      );
    });
    const dataArray = Object.values(response.data.products_map);
    const dataArrayWithColor = addColorToList(dataArray, colorList);
    yield put(getRejuvenationProductsSuccess(dataArrayWithColor));
  } catch (error) {
    console.log(error);
    yield put(getRejuvenationProductsError(error));
  }
}

const addColorToList = (dataArray, colorList) => {
  return dataArray.map((item, index) => ({
    ...item,
    color: colorList[index % colorList.length],
  }));
};

export function* deleteRejuvenation({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.DELETE_REJUVENATION_PROCEDURE, {
        ...payload,
      });
    });
    // yield put(deleteRejuvenationSuccess(response.data));
  } catch (error) {
    console.log(error);
    yield put(deleteRejuvenationError(error));
  }
}
export function* resetRejuvenation() {
  yield put(getRejuvenationProcedureSuccess([]));
}

export function* updateRejuvenationProcedure({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_REJUVENATION_PROCEDURE, {
        ...payload,
      });
    });
    yield put(updateRejuvenationProcedureSuccess(response.data));
    yield Toast.show({
      text1: 'Rejuvenation succesfull updated!',
      type: 'success',
      visibilityTime: 3000,
    });
  } catch (error) {
    yield put(updateRejuvenationProcedureError(error));
    yield Toast.show({
      text1: error,
      type: 'error',
      visibilityTime: 3000,
    });
  }
}

export default function* rejuvenationListSaga() {
  yield takeLatest(getRejuvenationProcedureStart, getRejuvenation);
  yield takeLatest(addRejuvenationProcedureStart, addRejuvenation);
  yield takeLatest(getRejuvenationProductsStart, getRejuvenationProducts);
  yield takeLatest(deleteRejuvenationStart, deleteRejuvenation);
  yield takeLatest(resetRejuvenationProcedure, deleteRejuvenation);
  yield takeLatest(
    updateRejuvenationProcedureStart,
    updateRejuvenationProcedure,
  );
}
