/**
 *
 */

import {
  GET_CLIENT,
  GET_CLIENT_SUCCESS,
  GET_CLIENT_ERROR,
  GET_CLIENT_ACTIVITY,
  GET_CLIENT_ACTIVITY_SUCCESS,
  GET_CLIENT_ACTIVITY_ERROR,
  GET_CLIENT_BILLS,
  GET_CLIENT_BILLS_SUCCESS,
  GET_CLIENT_BILLS_ERROR,
  GET_CLIENT_FORMS,
  GET_CLIENT_FORMS_SUCCESS,
  GET_CLIENT_FORMS_ERROR,
  GET_CLIENT_SESSIONS,
  GET_CLIENT_SESSIONS_SUCCESS,
  GET_CLIENT_SESSIONS_ERROR,
  GET_CLIENT_INSTALLMENTS,
  GET_CLIENT_INSTALLMENTS_SUCCESS,
  GET_CLIENT_INSTALLMENTS_ERROR,
  UPDATE_CLIENT_PROFILE,
  UPDATE_CLIENT_PROFILE_SUCCESS,
  UPDATE_CLIENT_PROFILE_ERROR,
  UPLOAD_CLIENT_FILE,
  UPLOAD_CLIENT_FILE_SUCCESS,
  UPLOAD_CLIENT_FILE_ERROR,
  DELETE_CLIENT_PROFILE,
} from './constants';
import { IClient } from './types';

export function getClientAction({ id }: { id: string }) {
  return { type: GET_CLIENT, id };
}
export function getClientSuccessAction(client: IClient) {
  return { type: GET_CLIENT_SUCCESS, client };
}
export function getClientErrorAction(error: any) {
  return { type: GET_CLIENT_ERROR, error };
}

export function getClientActivityAction({ id }: { id: string }) {
  return { type: GET_CLIENT_ACTIVITY, id };
}
export function getClientActivitySuccessAction(clientActivity: any) {
  return { type: GET_CLIENT_ACTIVITY_SUCCESS, clientActivity };
}
export function getClientActivityErrorAction(error: any) {
  return { type: GET_CLIENT_ACTIVITY_ERROR, error };
}

export function getClientBillsAction({ id }: { id: string }) {
  console.log(id, 'ID IN ACTIONS');
  return { type: GET_CLIENT_BILLS, id };
}
export function getClientBillsSuccessAction(clientBills: any) {
  return { type: GET_CLIENT_BILLS_SUCCESS, clientBills };
}
export function getClientBillsErrorAction(error: any) {
  return { type: GET_CLIENT_BILLS_ERROR, error };
}

export function getClientFormsAction({ id }: { id: string }) {
  return { type: GET_CLIENT_FORMS, id };
}
export function getClientFormsSuccessAction(clientForms: any) {
  return { type: GET_CLIENT_FORMS_SUCCESS, clientForms };
}
export function getClientFormsErrorAction(error: any) {
  return { type: GET_CLIENT_FORMS_ERROR, error };
}

export function getClientSessionsAction({ id }: { id: string }) {
  return { type: GET_CLIENT_SESSIONS, id };
}
export function getClientSessionsSuccessAction(clientSessions: any) {
  return { type: GET_CLIENT_SESSIONS_SUCCESS, clientSessions };
}
export function getClientSessionsErrorAction(error: any) {
  return { type: GET_CLIENT_SESSIONS_ERROR, error };
}

export function getClientInstallmentsAction({ id }: { id: string }) {
  return { type: GET_CLIENT_INSTALLMENTS, id };
}
export function getClientInstallmentsSuccessAction(clientInstallments: any) {
  return { type: GET_CLIENT_INSTALLMENTS_SUCCESS, clientInstallments };
}
export function getClientInstallmentsErrorAction(error: any) {
  return { type: GET_CLIENT_INSTALLMENTS_ERROR, error };
}

export function updateClientProfile(payload: any) {
  return { type: UPDATE_CLIENT_PROFILE, payload };
}
export function updateClientProfileSuccessAction(clientActivity: any) {
  return { type: UPDATE_CLIENT_PROFILE_SUCCESS, clientActivity };
}
export function updateClientProfileErrorAction(error: any) {
  return { type: UPDATE_CLIENT_PROFILE_ERROR, error };
}

export function uploadClientFile(payload: any) {
  return { type: UPLOAD_CLIENT_FILE, payload };
}
export function uploadClientFileSuccess(uploadClientFile: any) {
  return { type: UPLOAD_CLIENT_FILE_SUCCESS, uploadClientFile };
}
export function uploadClientFileError(error: any) {
  return { type: UPLOAD_CLIENT_FILE_ERROR, error };
}

export function deleteClientProfileAction(payload: any) {
  return { type: DELETE_CLIENT_PROFILE, payload };
}
