import { call, put, takeLatest } from 'redux-saga/effects';
import {
  addPaymentMethodErrorAction,
  addPaymentMethodSuccessAction,
  deletePaymentMethodErrorAction,
  deletePaymentMethodSuccessAction,
  modifyPaymentMethodErrorAction,
  modifyPaymentMethodSuccessAction,
} from './actions';
import {
  ADD_PAYMENT_METHOD,
  DELETE_PAYMENT_METHOD,
  MODIFY_PAYMENT_METHOD,
  WS_ACTIONS,
} from './constants';
import { request } from 'utils';

export function* addPaymentMethod({ payload }) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WS_ACTIONS.ADD_PAYMENT_METHOD, {
        ...payload,
      });
    });
    if (['success', 'ok'].includes(response?.status)) {
      yield put(addPaymentMethodSuccessAction(payload));
    } else {
      yield put(
        addPaymentMethodErrorAction({
          message: 'Error adding payment methodQ',
        }),
      );
    }
  } catch (error) {
    yield put(addPaymentMethodErrorAction(error));
  }
}

export function* deletePaymentMethod({ payload }) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WS_ACTIONS.DELETE_PAYMENT_METHOD, {
        ...payload,
      });
    });
    if (['success', 'ok'].includes(response?.status)) {
      yield put(deletePaymentMethodSuccessAction(payload));
    } else {
      yield put(
        deletePaymentMethodErrorAction({
          message: 'Error deleting payment method!',
        }),
      );
    }
  } catch (error) {
    yield put(deletePaymentMethodErrorAction(error));
  }
}

export function* modifyPaymentMethod({ payload }) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WS_ACTIONS.MODIFY_PAYMENT_METHOD, {
        ...payload,
      });
    });
    if (['success', 'ok'].includes(response?.status)) {
      yield put(modifyPaymentMethodSuccessAction(payload));
    } else {
      yield put(
        modifyPaymentMethodErrorAction({
          message: 'Error deleting payment method!',
        }),
      );
    }
  } catch (error) {
    yield put(modifyPaymentMethodErrorAction(error));
  }
}

export default function* paymentMethodsModalSaga() {
  yield takeLatest(ADD_PAYMENT_METHOD, addPaymentMethod);
  yield takeLatest(DELETE_PAYMENT_METHOD, deletePaymentMethod);
  yield takeLatest(MODIFY_PAYMENT_METHOD, modifyPaymentMethod);
}
