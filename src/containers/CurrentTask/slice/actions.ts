/**
 *
 */
import {
  SET_DATE,
  SET_SELECTED_CLIENT,
  SET_SELECTED_STAFF,
  CREATE_TASK,
  CREATE_TASK_ERROR,
  CREATE_TASK_SUCCESS,
  SET_SELECTED_TASK_TYPE,
  SET_LOG_DETAILS,
  SET_LOG_TITLE,
  SET_REMINDER,
  SET_DUE_DATE,
  SET_SELECTED_LABELS,
  SET_SELECTED_STAGE,
  INITIATE_TASK,
  CHANGE_CURRENT_TASK,
  DELETE_STAFF_TASK,
  DELETE_STAFF_TASK_SUCCESS,
  DELETE_STAFF_TASK_ERROR,
} from './constants';
import { ITaskType } from './types';

/*** */
export function setLogTitletion(value: string) {
  return { type: SET_LOG_TITLE, value };
}

export function setLogDetailsAction(value: string) {
  return { type: SET_LOG_DETAILS, value };
}
/*** */
export function setSelectedclientAction(client: any) {
  return { type: SET_SELECTED_CLIENT, client };
}

/*** */
export function setDateAction(date: Date) {
  return { type: SET_DATE, date };
}
/*** */
export function setReminderDateAction(date: Date) {
  return { type: SET_REMINDER, date };
}
/*** */
export function setDueDateAction(date: Date) {
  return { type: SET_DUE_DATE, date };
}
/*** */
export function setSelectedStaffAction(staff: any) {
  return { type: SET_SELECTED_STAFF, staff };
}

/*** */
export function createTASKAction(payload: any) {
  return { type: CREATE_TASK, payload };
}
export function createTASKSuccessAction() {
  return { type: CREATE_TASK_SUCCESS };
}
export function createTASKErrorAction(error: any) {
  return { type: CREATE_TASK_ERROR, error };
}
/*** */
export function deleteTaskAction(payload: { id: string; staff: string }) {
  return { type: DELETE_STAFF_TASK, payload };
}
export function deleteTaskSuccessAction() {
  return { type: DELETE_STAFF_TASK_SUCCESS };
}
export function deleteTaskErrorAction(error: any) {
  return { type: DELETE_STAFF_TASK_ERROR, error };
}
export function setSelectedTasktypeAction(tasktype: ITaskType) {
  return { type: SET_SELECTED_TASK_TYPE, tasktype };
}

export function changeCurrentTask(task: any) {
  return { type: CHANGE_CURRENT_TASK, task };
}
