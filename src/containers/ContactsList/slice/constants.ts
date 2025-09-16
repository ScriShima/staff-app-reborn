/**
 *
 */
const scope = 'src/containers/ContactsList';

/*** */
export const WebService = {
  GET_CLIENTS: 'get_clients',
  GET_CLIENTS_SEARCH: 'get_clients_search',
  SEND_BULK_SMS: 'send_sms_bulk',
  GET_STAFF_NOTES: 'get_staff_notes',
  ADD_STAFF_NOTE: 'add_staff_note',
  UPDATE_STAFF_NOTE: 'update_staff_note',
  DELETE_STAFF_NOTE: 'delete_staff_note',
};

/*** */
export const GET_CLIENTS = `${scope}/GET_CLIENTS`;
export const GET_CLIENTS_SUCCESS = `${scope}/GET_CLIENTS_SUCCESS`;
export const GET_CLIENTS_ERROR = `${scope}/GET_CLIENTS_ERROR`;
/*** */
export const GET_CLIENTS_SEARCH = `${scope}/GET_CLIENTS_SEARCH`;
export const GET_CLIENTS_SEARCH_SUCCESS = `${scope}/GET_CLIENTS_SEARCH_SUCCESS`;
export const GET_CLIENTS_SEARCH_ERROR = `${scope}/GET_CLIENTS_SEARCH_ERROR`;

/*** */
export const SET_SELECTED_CLIENT = `${scope}/SET_SELECTED_CLIENT`;
export const SET_BLAST_MESSAGE_SERVICE = `${scope}/SET_BLAST_MESSAGE_SERVICE`;
export const SET_BLAST_MESSAGE_TEXT = `${scope}/SET_BLAST_MESSAGE_TEXT`;
export const SEND_BLAST_MESSAGE = `${scope}/SEND_BLAST_MESSAGE`;
export const SEND_BLAST_MESSAGE_SUCESS = `${scope}/SEND_BLAST_MESSAGE_SUCESS`;

export const GET_STAFF_NOTES = `${scope}/GET_STAFF_NOTES`;
export const GET_STAFF_NOTES_SUCCESS = `${scope}/GET_STAFF_NOTES_SUCCESS`;
export const GET_STAFF_NOTES_ERROR = `${scope}/GET_STAFF_NOTES_ERROR`;

export const ADD_STAFF_NOTE = `${scope}/ADD_STAFF_NOTE`;
export const ADD_STAFF_NOTE_SUCCESS = `${scope}/ADD_STAFF_NOTE_SUCCESS`;
export const ADD_STAFF_NOTE_ERROR = `${scope}/ADD_STAFF_NOTE_ERROR`;

export const UPDATE_STAFF_NOTE = `${scope}/ UPDATE_STAFF_NOTE`;
export const UPDATE_STAFF_NOTE_SUCCESS = `${scope}/ UPDATE_STAFF_NOTE_SUCCESS`;
export const UPDATE_STAFF_NOTE_ERROR = `${scope}/ UPDATE_STAFF_NOTE_ERROR`;

export const DELETE_STAFF_NOTE = `${scope}/ DELETE_STAFF_NOTE`;
export const DELETE_STAFF_NOTE_SUCCESS = `${scope}/ DELETE_STAFF_NOTE_SUCCESS`;
export const DELETE_STAFF_NOTE_ERROR = `${scope}/ DELETE_STAFF_NOTE_ERROR`;
