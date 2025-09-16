/**
 *
 */

import {
  GET_CLIENTS,
  GET_CLIENTS_ERROR,
  GET_CLIENTS_SUCCESS,
  //
  GET_CLIENTS_SEARCH,
  GET_CLIENTS_SEARCH_ERROR,
  GET_CLIENTS_SEARCH_SUCCESS,
  //
  SET_SELECTED_CLIENT,
  SET_BLAST_MESSAGE_TEXT,
  SET_BLAST_MESSAGE_SERVICE,
  SEND_BLAST_MESSAGE,
  SEND_BLAST_MESSAGE_SUCESS,
  GET_STAFF_NOTES,
  GET_STAFF_NOTES_ERROR,
  GET_STAFF_NOTES_SUCCESS,
  ADD_STAFF_NOTE,
  ADD_STAFF_NOTE_SUCCESS,
  ADD_STAFF_NOTE_ERROR,
  UPDATE_STAFF_NOTE,
  UPDATE_STAFF_NOTE_SUCCESS,
  UPDATE_STAFF_NOTE_ERROR,
  DELETE_STAFF_NOTE,
  DELETE_STAFF_NOTE_SUCCESS,
  DELETE_STAFF_NOTE_ERROR,
} from './constants';

/*** */
export function getClientsAction(payload: any) {
  return { type: GET_CLIENTS, payload };
}
export function getClientsSuccessAction(clientsList: any) {
  return { type: GET_CLIENTS_SUCCESS, clientsList };
}
export function getCLientsErrorAction(error: any) {
  return { type: GET_CLIENTS_ERROR, error };
}

/*** */
export function getClientsSearchAction(payload: any) {
  return { type: GET_CLIENTS_SEARCH, payload };
}
export function getClientsSearchSuccessAction(clientsList: any) {
  return { type: GET_CLIENTS_SEARCH_SUCCESS, clientsList };
}
export function getClientsSearchErrorAction(error: any) {
  return { type: GET_CLIENTS_SEARCH_ERROR, error };
}

/*** */
export function setSelectedClientAction(client: any) {
  return { type: SET_SELECTED_CLIENT, client };
}

export function setBlastMessageTextAction(text: any) {
  return { type: SET_BLAST_MESSAGE_TEXT, text };
}

export function setBlastMessageServiceAction(service: any) {
  return { type: SET_BLAST_MESSAGE_SERVICE, service };
}

export function sendBlastMessageSucessAction() {
  return { type: SEND_BLAST_MESSAGE_SUCESS };
}

export function sendBlastMessageAction(users: string[]) {
  return { type: SEND_BLAST_MESSAGE, users };
}
//get staff note
export function getStaffNotes(payload: any) {
  return { type: GET_STAFF_NOTES, payload };
}
export function getStaffNotesSuccess(clientNotes: any) {
  return { type: GET_STAFF_NOTES_SUCCESS, clientNotes };
}
export function getStaffNotesError(error: any) {
  return { type: GET_STAFF_NOTES_ERROR, error };
}
//add note
export function addSaffNote(payload: any) {
  return { type: ADD_STAFF_NOTE, payload };
}
export function addSaffNoteSuccess(payload: any) {
  return { type: ADD_STAFF_NOTE_SUCCESS, payload };
}
export function addSaffNoteError(error: any) {
  return { type: ADD_STAFF_NOTE_ERROR, error };
}
//update note
export function updateStaffNote(payload: any) {
  return { type: UPDATE_STAFF_NOTE, payload };
}
export function updateStaffNoteSuccess(payload: any) {
  return { type: UPDATE_STAFF_NOTE_SUCCESS, payload };
}
export function updateStaffNoteError(error: any) {
  return { type: UPDATE_STAFF_NOTE_ERROR, error };
}
//delete staff note
export function deleteStaffNote(payload: any) {
  return { type: DELETE_STAFF_NOTE, payload };
}
export function deleteStaffNoteSuccess(payload: any) {
  return { type: DELETE_STAFF_NOTE_SUCCESS, payload };
}
export function deleteStaffNoteError(error: any) {
  return { type: DELETE_STAFF_NOTE_ERROR, error };
}
