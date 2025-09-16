/*
 *
 * AppointmentsList reducer
 *
 */

import produce from 'immer';
import {
  GET_CLIENTS,
  GET_CLIENTS_SUCCESS,
  GET_CLIENTS_ERROR,
  //
  GET_CLIENTS_SEARCH,
  GET_CLIENTS_SEARCH_ERROR,
  GET_CLIENTS_SEARCH_SUCCESS,
  //
  SET_BLAST_MESSAGE_SERVICE,
  SET_BLAST_MESSAGE_TEXT,
  SEND_BLAST_MESSAGE_SUCESS,
  // notes
  GET_STAFF_NOTES,
  GET_STAFF_NOTES_SUCCESS,
  GET_STAFF_NOTES_ERROR,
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
import { ClientsListState } from './types';

export const initialState: ClientsListState = {
  loading: false,
  refreshing: false,
  error: false,
  clientsList: [],
  searchResult: [],
  clientNotes: [],
  offset: 0,
  limit: 10,
  selectedClient: null,
  blastMessage: {
    text: '',
    service: null,
  },
};

/* eslint-disable default-case, no-param-reassign */
const clientsListReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_CLIENTS:
    case GET_CLIENTS_SEARCH:
      if (action.payload.firstPage) {
        draft.clientsList = [];
        draft.offset = 0;
        draft.loading = true;
      } else {
        draft.refreshing = true;
      }
      break;
    case GET_CLIENTS_SUCCESS:
      draft.loading = false;
      draft.refreshing = false;
      draft.clientsList = draft.clientsList.concat(action.clientsList);
      draft.offset = draft.offset + 10;
      break;
    case GET_CLIENTS_SEARCH_SUCCESS:
      draft.loading = false;
      draft.refreshing = false;
      draft.clientsList = action.clientsList;
      draft.offset = draft.offset + 10;
      break;
    case GET_CLIENTS_ERROR:
    case GET_CLIENTS_SEARCH_ERROR:
      draft.loading = false;
      draft.refreshing = false;
      draft.error = action.error;
      break;

    case SET_BLAST_MESSAGE_SERVICE:
      draft.blastMessage.service = action.service;
      break;
    case SET_BLAST_MESSAGE_TEXT:
      draft.blastMessage.text = action.text;

      break;
    case SEND_BLAST_MESSAGE_SUCESS:
      draft.blastMessage = initialState.blastMessage;
      break;
    case GET_STAFF_NOTES:
      draft.loading = true;
      draft.error = false;
      break;
    case GET_STAFF_NOTES_SUCCESS:
      draft.loading = false;
      draft.error = false;
      draft.clientNotes = action.clientNotes; // Update clientNotes with the received notes
      break;
    case GET_STAFF_NOTES_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case ADD_STAFF_NOTE:
      draft.loading = true;
      draft.error = false;
      break;
    case ADD_STAFF_NOTE_SUCCESS:
      draft.loading = false;
      draft.error = false;
      // draft.clientNotes = action.clientNotes;
      break;
    case ADD_STAFF_NOTE_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case UPDATE_STAFF_NOTE:
      draft.loading = true;
      draft.error = false;
      break;
    case UPDATE_STAFF_NOTE_SUCCESS:
      draft.loading = false;
      draft.error = false;
      break;
    case UPDATE_STAFF_NOTE_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case DELETE_STAFF_NOTE:
      draft.loading = true;
      draft.error = false;
      break;
    case DELETE_STAFF_NOTE_SUCCESS:
      draft.loading = false;
      draft.error = false;
      break;
    case DELETE_STAFF_NOTE_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
  }
}, initialState);

export default clientsListReducer;
