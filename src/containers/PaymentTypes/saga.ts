/**
 *
 */

import {
  ADD_PAYMENT_METHOD_SUCCESS,
  DELETE_PAYMENT_METHOD_SUCCESS,
  MODIFY_PAYMENT_METHOD_SUCCESS,
} from '../../components/PaymentMethodsModal/constants';
import { call, put, takeLatest } from 'redux-saga/effects';

import {
  getPaymentMethodsErrorAction,
  getPaymentMethodsSuccessAction,
} from './actions';
import { GET_PAYMENT_METHODS, WS_ACTIONS } from './constants';
import { request } from 'utils';

export function* getPaymentMethods() {
  try {
    const { data: response } = yield call(async () => {
      return request.runAction(WS_ACTIONS.GET_PAYMENT_METHODS, {});
    });

    // let paySense = {
    //   id: '20',
    //   name: 'cs card',
    //   alias: 'cs card',
    // }

    // let payments = response?.data
    // payments.push(paySense)

    if (['success', 'ok'].includes(response?.type)) {
      yield put(getPaymentMethodsSuccessAction(response?.data));
    } else {
      yield put(
        getPaymentMethodsErrorAction({
          message: 'Failed to load payment methods!',
        }),
      );
    }
  } catch (error) {
    yield put(getPaymentMethodsErrorAction(error));
  }
}

// Individual exports for testing
export default function* payAppointmentAdapterSaga() {
  yield takeLatest(GET_PAYMENT_METHODS, getPaymentMethods);
  yield takeLatest(ADD_PAYMENT_METHOD_SUCCESS, getPaymentMethods);
  yield takeLatest(DELETE_PAYMENT_METHOD_SUCCESS, getPaymentMethods);
  yield takeLatest(MODIFY_PAYMENT_METHOD_SUCCESS, getPaymentMethods);
}
