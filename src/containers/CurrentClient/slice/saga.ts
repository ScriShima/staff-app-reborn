import { AnyAction } from 'redux';
import { call, takeLatest, put } from 'redux-saga/effects';
import { request } from 'utils';
import {
  getClientActivityErrorAction,
  getClientActivitySuccessAction,
  getClientBillsErrorAction,
  getClientBillsSuccessAction,
  getClientErrorAction,
  getClientFormsErrorAction,
  getClientFormsSuccessAction,
  getClientInstallmentsErrorAction,
  getClientInstallmentsSuccessAction,
  getClientSessionsErrorAction,
  getClientSessionsSuccessAction,
  getClientSuccessAction,
  updateClientProfileErrorAction,
  updateClientProfileSuccessAction,
  uploadClientFileError,
  uploadClientFileSuccess,
} from './actions';
import {
  DELETE_CLIENT_PROFILE,
  GET_CLIENT,
  GET_CLIENT_ACTIVITY,
  GET_CLIENT_BILLS,
  GET_CLIENT_FORMS,
  GET_CLIENT_INSTALLMENTS,
  GET_CLIENT_SESSIONS,
  UPDATE_CLIENT_PROFILE,
  UPLOAD_CLIENT_FILE,
  WebService,
} from './constants';
import { Toast } from 'react-native-toast-message/lib/src/Toast';

export function* getClient({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENT, {
        id,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getClientSuccessAction(response.data));
    } else {
      yield put(getClientErrorAction(response.message));
    }
  } catch (error) {
    yield put(getClientErrorAction(error));
  }
}

export function* getClientActivity({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENT_ACTIVITY, {
        id,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getClientActivitySuccessAction(response.data));
    } else {
      yield put(getClientActivityErrorAction(response.message));
    }
  } catch (error) {
    yield put(getClientActivityErrorAction(error));
  }
}

export function* getClientBills({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENT_BILLS, {
        client_id: id,
        limit: 10000,
      });
    });
    if (['success', 'ok', 'OK', 'notice'].includes(response.type)) {
      yield put(getClientBillsSuccessAction(response.data));
    } else {
      yield put(getClientBillsErrorAction(response.message));
    }
  } catch (error) {
    yield put(getClientBillsErrorAction(error));
  }
}

export function* getClientForms({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENT_FORMS, {
        client_id: id,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getClientFormsSuccessAction(response.data));
    } else {
      yield put(getClientFormsErrorAction(response.message));
    }
  } catch (error) {
    yield put(getClientFormsErrorAction(error));
  }
}
export function* getClientInstallments({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENT_INSTALLMENTS, {
        client_id: id,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getClientInstallmentsSuccessAction(response.data));
    } else {
      yield put(getClientInstallmentsErrorAction(response.message));
    }
  } catch (error) {
    yield put(getClientInstallmentsErrorAction(error));
  }
}

export function* getClientSessions({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENT_SESSIONS, {
        client_id: id,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getClientSessionsSuccessAction(response.data));
    } else {
      yield put(getClientSessionsErrorAction(response.message));
    }
  } catch (error) {
    yield put(getClientSessionsErrorAction(error));
  }
}

export function* updateClientProfile({ payload }: AnyAction) {
  try {
    // yield call(async () => {
    //   console.log(payload.gdpr, 'GDPR');
    //   return await request.runAction(WebService.GDPR_FOR_CLIENT, {
    //     ...payload.gdpr,
    //   });
    // });

    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_CLIENT_PROFILE, {
        ...payload.payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(updateClientProfileSuccessAction(response.data));
    } else {
      yield put(updateClientProfileErrorAction(response.message));
    }
  } catch (error) {
    yield put(updateClientProfileErrorAction(error));
  }
}
export function* uploadClientFile({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPLOAD_CLIENT_FILE, {
        file: payload.file,
        client_id: payload.client_id,
        file_name: 'payload.file',
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(uploadClientFileSuccess(response.data));
      yield Toast.show({
        text1: 'File succesfull added!',
        type: 'success',
        visibilityTime: 3000,
      });
    } else {
      yield put(uploadClientFileError(response));
    }
  } catch (error) {
    yield put(uploadClientFileError(error));
  }
}

export function* deleteClientProfile({ payload }: AnyAction) {
  const { data: response } = yield call(async () => {
    return await request.runAction(WebService.DELETE_CLIENT_PROFILE, {
      ...payload,
    });
  });
}

// Individual exports for testing
export default function* currentClientSaga() {
  yield takeLatest(GET_CLIENT, getClient);
  yield takeLatest(GET_CLIENT_ACTIVITY, getClientActivity);
  yield takeLatest(GET_CLIENT_BILLS, getClientBills);
  yield takeLatest(GET_CLIENT_FORMS, getClientForms);
  yield takeLatest(GET_CLIENT_SESSIONS, getClientSessions);
  yield takeLatest(GET_CLIENT_INSTALLMENTS, getClientInstallments);
  yield takeLatest(UPDATE_CLIENT_PROFILE, updateClientProfile);
  yield takeLatest(UPLOAD_CLIENT_FILE, uploadClientFile);
  yield takeLatest(DELETE_CLIENT_PROFILE, deleteClientProfile);
}
