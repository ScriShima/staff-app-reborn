import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import {
  sendBlastMessageAction,
  sendBlastMessageSuccessAction,
  sendBlastMessageErrorAction,
  getPaymentProcesorsAction,
  getPaymentProcesorsSuccessAction,
  getPaymentProcesorsErrorAction,
  initializePaymentSuccessAction,
  initializePaymentAction,
  getCreditBalanceAction,
  getCreditBalanceSuccessAction,
  getCreditBalanceErrorAction,
  initializePaymentErrorAction,
  processPaymentAction,
  processPaymentSuccessAction,
  processPaymentErrorAction,
} from './actions';
import { loadState, saveState } from 'utils/localStorage';
import {
  GET_LIST_PAYMENT_PROCESORS,
  GET_SMS_CREDIT_BALANCE,
  INITIALIZE_PAYMENT,
  PROCESS_PAYMENT,
  SEND_BLAST_MESSAGE,
  WebService,
} from './constants';

export function* sendMessage({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.SEND_BLAST_MESSAGE, payload);
    });
    yield put(
      sendBlastMessageSuccessAction({
        notifications: response.data,
      }),
    );
  } catch (error) {
    yield put(sendBlastMessageErrorAction(error));
  }
}

export function* getPaymentProcesors({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        WebService.GET_LIST_PAYMENT_PROCESORS,
        payload,
      );
    });
    yield put(
      getPaymentProcesorsSuccessAction({
        bundles: response,
      }),
    );
  } catch (error) {
    yield put(getPaymentProcesorsErrorAction(error));
  }
}

export function* initializePayment({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.INITIALIZE_PAYMENT, payload);
    });
    yield put(
      initializePaymentSuccessAction({
        initPayment: response.link,
      }),
    );
  } catch (error) {
    console.log('ERROR');
    yield put(initializePaymentErrorAction(error));
  }
}

export function* getCreditBalance({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(
        WebService.GET_SMS_CREDIT_BALANCE,
        payload,
      );
    });

    yield put(
      getCreditBalanceSuccessAction({
        creditBalance: response.data,
      }),
    );
  } catch (error) {
    yield put(getCreditBalanceErrorAction(error));
  }
}

export function* processPayment() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.PROCESS_PAYMENT, {});
    });

    yield put(processPaymentSuccessAction());
  } catch (error) {
    yield put(processPaymentErrorAction(error));
  }
}

export default function* Saga() {
  yield takeLatest(SEND_BLAST_MESSAGE, sendMessage);
  yield takeLatest(GET_LIST_PAYMENT_PROCESORS, getPaymentProcesors);
  yield takeLatest(INITIALIZE_PAYMENT, initializePayment);
  yield takeLatest(GET_SMS_CREDIT_BALANCE, getCreditBalance);
  yield takeLatest(PROCESS_PAYMENT, processPayment);
}
