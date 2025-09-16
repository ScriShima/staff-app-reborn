import { Alert } from 'react-native';
import { AnyAction } from 'redux';
import { call, takeLatest, put, all } from 'redux-saga/effects';
import { request } from 'utils';
import { actions } from '.';
import { loadState, saveState } from 'utils/localStorage';
import { GET_NOTIFICATIONS } from './api';

export function* addNotifications({ payload }: AnyAction) {
  try {
    const { notification } = payload;
    yield put(
      actions.addNotificationsSuccess({
        notification: {
          title: notification.title,
          text: notification.text,
          data: notification.data,
        },
      }),
    );
    loadState('notifications').then((notificationsState) =>
      saveState('notifications', [...notificationsState, notification]),
    );
  } catch (error) {
    yield put(actions.addNotificationsError(error));
  }
}

export function* addNotificationToken({ payload: { token } }: AnyAction) {
  try {
    yield put(
      actions.addNotificationTokenSuccess({
        token,
      }),
    );
  } catch (error) {
    yield put(actions.addNotificationTokenError(error));
  }
}

export function* getNotifications({ payload }: AnyAction) {
  try {
    console.log('getNotifications response');

    const { data: response } = yield call(async () => {
      return await request.runAction(GET_NOTIFICATIONS, payload);
    });

    yield put(
      actions.getMyNotificationsSuccess({
        notifications: response.data,
      }),
    );
  } catch (error) {
    yield put(actions.getMyNotificationsError(error));
  }
}

export default function* Saga() {
  yield takeLatest(actions.getMyNotifications, getNotifications);
  yield takeLatest(actions.addNotificationToken, addNotificationToken);
  yield takeLatest(actions.addNotifications, addNotifications);
}
