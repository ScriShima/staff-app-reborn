import { AnyAction } from 'redux';
import { call, put, select, takeLatest } from 'redux-saga/effects';

import { request } from 'utils';
import { goBack, navigate } from 'utils/rootNavigation';
import { getBookingAction } from 'containers/BookingDetails/slice/actions';
import { initialState } from './reducer';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { translate } from 'i18n';
import { selectBooking } from 'containers/BookingDetails/slice/selectors';
import { SCREENS } from 'navigators/constants';
import { CREATE_TASK, DELETE_STAFF_TASK, WebService } from './constants';
import { selectCurrentTask } from './selectors';
import { ICurrentTask } from './types';
import moment from 'moment';
import {
  selectTaskCategories,
  selectTaskLabels,
} from 'containers/TaskAndNotes/slice/selectors';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import {
  createTASKErrorAction,
  createTASKSuccessAction,
  deleteTaskErrorAction,
  deleteTaskSuccessAction,
} from './actions';
import messages from 'screens/staff/AddTaskScreen/messages';
import {
  getMoreTasksAction,
  getTasksAction,
} from 'containers/TaskAndNotes/slice/actions';

export function* deleteTask({ payload }: AnyAction) {
  try {
    console.log(payload);
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.DELETE_STAFF_TASK, {
        id: payload.id,
        staff_id: payload.staff,
      });
    });
    console.log(
      response,
      '---------------------------deleteTask-------------------------------',
    );
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(deleteTaskSuccessAction());
      yield put(getTasksAction());

      yield put(
        showAlertAction({
          title: translate(
            messages.deleteTaskSuccess.scope,
            messages.deleteTaskSuccess.options,
          ),
          duration: 3000,
          gravity: 'top',
          type: 'success',
        }),
      );
      navigate(SCREENS.TASKS as never);
    } else {
      yield put(deleteTaskErrorAction(response.message));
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
    yield put(createTASKErrorAction(error));
  }
}

export function* createTask({ payload }: AnyAction) {
  const task: ICurrentTask = yield select(selectCurrentTask);
  const labels: Array<any> = yield select(selectTaskLabels);
  const stages: Array<any> = yield select(selectTaskCategories);
  const selectedStages = stages.filter((item) => item.selected);
  const user: { id: string } = yield select(selectUser);
  try {
    const { data: response } = yield call(async () => {
      console.log(
        response,
        'TITLE----------------------------------------------------------',
      );
      return await request.runAction(WebService.ADD_TASK, {
        title: payload ? payload.title : task.title,
        notes: payload ? null : task.details,
        client_id: payload ? payload.client_id : task.client?.id,
        staff_id: payload ? payload.staff_id : task.staff?.id,
        due_date: task.dueDate
          ? moment(task.dueDate).format('YYYY-MM-DD')
          : moment().format('YYYY-MM-DD'),
        due_time: task.dueDate
          ? moment(task.dueDate).format('HH:mm')
          : moment().format('HH:mm'),
        labels: labels
          .filter((item: any) => item.selected)
          .map((item: any) => item.id)
          .join(','),
        added_by: user.id,
        email_reminder_enabled: task.reminderDate ? 1 : 0,
        email_reminder_date: task.reminderDate
          ? moment(task.reminderDate).format('YYYY-MM-DD')
          : '',
        email_reminder_time: task.reminderDate
          ? moment(task.reminderDate).format('HH:mm:ss')
          : '',
        sms_reminder_enabled: task.reminderDate ? 1 : 0,
        sms_reminder_date: task.reminderDate
          ? moment(task.reminderDate).format('YYYY-MM-DD')
          : '',
        sms_reminder_time: task.reminderDate
          ? moment(task.reminderDate).format('HH:mm:ss')
          : '',

        category_id: selectedStages.length > 0 ? selectedStages[0].id : '',
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(createTASKSuccessAction());
      yield put(getTasksAction());

      yield put(
        showAlertAction({
          title: translate(
            messages.addTaskSuccess.scope,
            messages.addTaskSuccess.options,
          ),
          duration: 3000,
          gravity: 'top',
          type: 'success',
        }),
      );
      navigate(SCREENS.TASKS as never);
    } else {
      console.log('else', response);
      yield put(createTASKErrorAction(response.message));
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
    console.log('error', error);
    yield put(createTASKErrorAction(error));
  }
}
// Individual exports for testing
export default function* currentTaskSaga() {
  yield takeLatest(CREATE_TASK, createTask);
  yield takeLatest(DELETE_STAFF_TASK, deleteTask);
}
