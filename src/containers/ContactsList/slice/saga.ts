import { AnyAction } from 'redux';
import { call, takeLatest, put, takeEvery, select } from 'redux-saga/effects';

import {
  getClientsSuccessAction,
  getCLientsErrorAction,
  getClientsSearchSuccessAction,
  getClientsSearchErrorAction,
  sendBlastMessageSucessAction,
  getStaffNotesSuccess,
  getStaffNotesError,
  addSaffNoteSuccess,
  addSaffNoteError,
  updateStaffNoteSuccess,
  updateStaffNoteError,
  deleteStaffNoteSuccess,
  deleteStaffNoteError,
} from './actions';

import {
  ADD_STAFF_NOTE,
  DELETE_STAFF_NOTE,
  GET_CLIENTS,
  GET_CLIENTS_SEARCH,
  GET_STAFF_NOTES,
  SEND_BLAST_MESSAGE,
  UPDATE_STAFF_NOTE,
  WebService,
} from './constants';
import { request } from 'utils';
import { selectBlastMessage, selectLimit, selectOffset } from './selectors';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { delay } from 'redux-saga/effects';

export function* getClients({ payload }: AnyAction) {
  const offset: number = yield select(selectOffset);
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENTS, {
        from: offset,
        to: 10,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getClientsSuccessAction(response.data.list));
    } else {
      yield put(getCLientsErrorAction(response.message));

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
    yield put(getCLientsErrorAction(error));
  }
}

export function* getClientSearch({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_CLIENTS_SEARCH, {
        ...payload,
      });
    });
    if (['notice'].includes(response?.type)) {
      yield put(getClientsSearchErrorAction(response.data));
      yield put(
        showAlertAction({
          title: response.data,
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    } else {
      yield put(getClientsSearchSuccessAction(response));
    }
  } catch (error) {
    yield put(getClientsSearchErrorAction(error));
  }
}

export function* sendBlastMessage({ users }: AnyAction) {
  try {
    const blastMessageData = yield select(selectBlastMessage);

    const text =
      blastMessageData.text + blastMessageData?.service
        ? `\n ${blastMessageData.service.title}\n${blastMessageData.service.price}`
        : '';

    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.SEND_BULK_SMS, {
        message: text,
        clients_id: users,
      });
    });

    const notSendPhones = response.invalid_phone_number_client
      ?.map((item) => item.phone)
      .join(', ');

    if (notSendPhones.length)
      yield put(
        showAlertAction({
          title: 'Message was not send to these phone ' + notSendPhones,
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    else {
      yield put(
        showAlertAction({
          title: 'Messages were sucessfully send',
          duration: 3000,
          gravity: 'top',
          type: 'success',
        }),
      );
    }

    yield put(sendBlastMessageSucessAction());
  } catch (error) {
    console.log(error);

    yield put(
      showAlertAction({
        title: 'Message was not send',
        duration: 3000,
        gravity: 'top',
        type: 'warning',
      }),
    );
  }
}

export function* getStaffNotes({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_STAFF_NOTES, {
        client_id: payload.client_id,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getStaffNotesSuccess(response.data));
    } else {
      yield put(getStaffNotesError(response.message));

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
    yield put(getStaffNotesError(error));
  }
}
export function* addStaffNote({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.ADD_STAFF_NOTE, {
        ...payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(addSaffNoteSuccess());
      yield delay(500);
    } else {
      yield put(addSaffNoteError(response.message));
    }
  } catch (error) {
    yield put(addSaffNoteError(error));
  }
}

export function* updateStaffNote({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_STAFF_NOTE, {
        ...payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(updateStaffNoteSuccess());
      yield delay(500);
    } else {
      yield put(updateStaffNoteError(response.message));
    }
  } catch (error) {
    yield put(updateStaffNoteError(error));
  }
}

export function* deleteStaffNote({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.DELETE_STAFF_NOTE, {
        ...payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(deleteStaffNoteSuccess());
      yield delay(500);
    } else {
      yield put(deleteStaffNoteError(response.message));
    }
  } catch (error) {
    yield put(deleteStaffNoteError(error));
  }
}

export default function* staffListSaga() {
  yield takeLatest(GET_CLIENTS, getClients);
  yield takeLatest(GET_CLIENTS_SEARCH, getClientSearch);
  yield takeLatest(SEND_BLAST_MESSAGE, sendBlastMessage);
  yield takeLatest(GET_STAFF_NOTES, getStaffNotes);
  yield takeLatest(ADD_STAFF_NOTE, addStaffNote);
  yield takeLatest(UPDATE_STAFF_NOTE, updateStaffNote);
  yield takeLatest(DELETE_STAFF_NOTE, deleteStaffNote);
}
