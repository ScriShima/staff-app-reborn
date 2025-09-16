import { AnyAction } from 'redux';
import {
  call,
  takeLatest,
  put,
  take,
  takeEvery,
  select,
} from 'redux-saga/effects';
import {
  getTasksSuccessAction,
  getTasksErrorAction,
  getTasksCategoriesAction,
  getTasksCategoriesSuccessAction,
  getTasksCategoriesErrorAction,
  getTasksLabelsErrorAction,
  getTasksLabelsSuccessAction,
  getMoreTasksSuccessAction,
  getMoreTasksErrorAction,
  UpdateTasSuccesskAction,
  UpdateTaskErrorAction,
  getMoreTasksAction,
  getTasksAction,
} from './actions';

import {
  WebService,
  GET_TASKS,
  GET_TASKS_LABELS,
  GET_TASKS_CATEGORIES,
  GET_MORE_TASKS,
  UPDATE_STAFF_TASK,
} from './constants';
import { request } from 'utils';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import {
  selectFocusedTab,
  selectOffset,
  selectSearchText,
  selectTaskCategories,
  selectTaskLabels,
} from './selectors';
import { ICurrentTask } from 'containers/CurrentTask/slice/types';
import { selectCurrentTask } from 'containers/CurrentTask/slice/selectors';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function* getTasks() {
  const selectedTab: {
    name: string;
    filters: {
      status: string;
      due_to?: string;
      due_from?: string;
      is_deleted?: number;
    };
  } = yield select(selectFocusedTab);
  if (selectedTab.filters.status == 'DONT_SEND') return;

  const searchText: string = yield select(selectSearchText);
  const labels: Array<any> = yield select(selectTaskLabels);
  const categories: Array<any> = yield select(selectTaskCategories);

  try {
    const { data: response } = yield call(async () => {
      // console.log(
      //   labels.filter((item: any) => item.selected).map((item) => item.id),
      //   'labels---------------------------------',
      // );
      // console.log(
      //   categories.filter((item: any) => item.selected).map((item) => item.id),
      //   'categories',
      // );
      // console.log(selectedTab.filters, 'SELECTEDTAB');

      return await request.runAction(WebService.GET_TASKS, {
        labels: labels
          .filter((item: any) => item.selected)
          .map((item) => item.id),
        categories: categories
          .filter((item: any) => item.selected)
          .map((item) => item.id),
        title: searchText,
        offset: 0,
        limit: 20,
        ...selectedTab.filters,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getTasksSuccessAction(response.data));
    } else {
      yield put(
        showAlertAction({
          title: response.message,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
      yield put(getTasksErrorAction(response.message));
    }
  } catch (error) {
    console.log(error);
    yield put(getTasksErrorAction(error));
  }
}

export function* getMoreTasks() {
  const selectedTab: {
    name: string;
    filters: {
      status: string;
      due_to?: string;
      due_from?: string;
      is_deleted?: number;
    };
  } = yield select(selectFocusedTab);
  if (selectedTab.filters.status == 'DONT_SEND') return;

  const offset: number = yield select(selectOffset);
  const searchText: string = yield select(selectSearchText);
  const labels: Array<any> = yield select(selectTaskLabels);
  const categories: Array<any> = yield select(selectTaskCategories);

  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_TASKS, {
        offset,
        limit: 20,
        labels: labels
          .filter((item: any) => item.selected)
          .map((item) => item.id),
        categories: categories
          .filter((item: any) => item.selected)
          .map((item) => item.id),
        title: searchText,
        ...selectedTab.filters,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getMoreTasksSuccessAction(response.data));
    } else {
      yield put(
        showAlertAction({
          title: response.message,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
      yield put(getMoreTasksErrorAction(response.message));
    }
  } catch (error) {
    console.log(error);
    yield put(getMoreTasksErrorAction(error));
  }
}

export function* getLabels() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_TASKS_LABELS, {});
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(
        getTasksLabelsSuccessAction(
          response.data
            .filter((item: any) => item.is_deleted == 0)
            .map((item: any) => ({
              ...item,
              selected: false,
              color: ['#fff', '#ffffff'].includes(item.color.substring(0, 7))
                ? 'black'
                : item.color,
            })),
        ),
      );
    } else {
      yield put(
        showAlertAction({
          title: response.message,
          duration: 3000,
          gravity: 'top',
          type: 'error',
        }),
      );
      yield put(getTasksLabelsErrorAction(response.message));
    }
  } catch (error) {
    console.log(error);
    yield put(getTasksLabelsErrorAction(error));
  }
}

export function* getCategories() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_TASKS_CATEGORIES, {});
    });
    // if (['success', 'ok', 'OK'].includes(response.type)) {
    yield put(
      getTasksCategoriesSuccessAction(
        response.data
          .filter((item: any) => item.is_deleted == 0)
          .map((item: any) => ({
            ...item,
            selected: false,
          })),
      ),
    );
    // } else {
    //   yield put(
    //     showAlertAction({
    //       title: response.message,
    //       duration: 3000,
    //       gravity: 'top',
    //       type: 'error',
    //     }),
    //   );
    //   yield put(getTasksCategoriesErrorAction(response.message));
    // }
  } catch (error) {
    console.log(error);
    yield put(getTasksCategoriesErrorAction(error));
  }
}

export function* updateStaffTask({ payload }: any) {
  try {
    const task: ICurrentTask = yield select(selectCurrentTask);
    const labels: Array<any> = yield select(selectTaskLabels);
    const stages: Array<any> = yield select(selectTaskCategories);
    const selectedStages = stages.filter((item) => item.selected);
    const user: { id: string } = yield select(selectUser);
    console.log(
      labels.filter((item: any) => item.selected).map((item: any) => item.id),
      'LABELS SAGA',
    );
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_STAFF_TASK, {
        title: task.title,
        notes: task.details,
        client_id: task.client?.id,
        staff_id: task.staff?.id,
        due_date: task.dueDate
          ? moment(task.dueDate).format('YYYY-MM-DD')
          : moment().format('YYYY-MM-DD'),
        due_time: task.dueDate
          ? moment(task.dueDate).format('HH:mm')
          : moment().format('HH:mm'),
        labels: labels
          .filter((item: any) => item.selected)
          .map((item: any) => item.id),
        added_by: user.id,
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

        ...payload,
      });
    });

    // if (['success', 'ok', 'OK'].includes(response.type)) {
    yield put(UpdateTasSuccesskAction());
    yield put(getTasksAction());

    // } else {
    //   yield put(
    //     showAlertAction({
    //       title: response.message,
    //       duration: 3000,
    //       gravity: 'top',
    //       type: 'error',
    //     }),
    //   );
    //   yield put(getTasksCategoriesErrorAction(response.message));
    // }
  } catch (error) {
    console.log(error, error.error);
    yield put(UpdateTaskErrorAction(error));
  }
}

// Individual exports for testing
export default function* taskListSaga() {
  // See example in containers/HomePage/saga.js
  yield takeLatest(GET_TASKS, getTasks);
  yield takeLatest(GET_MORE_TASKS, getMoreTasks);
  yield takeLatest(GET_TASKS_LABELS, getLabels);
  yield takeLatest(GET_TASKS_CATEGORIES, getCategories);
  yield takeLatest(UPDATE_STAFF_TASK, updateStaffTask);
}
