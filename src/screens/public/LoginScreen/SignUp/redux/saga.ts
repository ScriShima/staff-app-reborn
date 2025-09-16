import AsyncStorage from '@react-native-async-storage/async-storage';
import { takeLatest, call, put, select } from 'redux-saga/effects';
import { signUpSuccessAction, signUpErrorAction } from './actions';
import { WS_ACTIONS, SIGNUP_CLIENT } from './constants';
import { makeSelectPayload } from './selectors';
import { request } from 'utils';
import { signInSuccessAction } from 'containers/AuthHelper/slice/actions';
import { showAlertAction } from 'providers/AlertsProvider/actions';

export function* signUpClient() {
  let data;

  try {
    const payload = yield select(makeSelectPayload);

    const { data: response } = yield call(async () => {
      await AsyncStorage.setItem('@signing', '0');
      await AsyncStorage.setItem('@register_email', payload.email);
      await AsyncStorage.setItem('@register_password', payload.password);
      await AsyncStorage.setItem('@signing', '1');

      return await request.runAction(WS_ACTIONS.WS_SIGNUP_CLIENT, {
        ...{ ...payload, license_id: 0 },
      });
    });

    yield put(
      showAlertAction({
        title:
          error?.response?.data?.data.message ||
          'There has been a problem while processing the signup, Please try again!',
        duration: 5000,
        gravity: 'top',
        type: 'warning',
      }),
    );
    if (['success', 'ok'].includes(response.type)) {
      yield put(signInSuccessAction(response.token, response.extra.account));
    } else {
      yield put(signUpErrorAction({ message: 'Failed to register' }));
    }
  } catch (error) {
    yield put(signUpErrorAction(error));
  }
}

export default function* staffRegisterSaga() {
  yield takeLatest(SIGNUP_CLIENT, signUpClient);
}
