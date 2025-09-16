import produce from 'immer';
import {
  GET_CLIENT,
  GET_CLIENT_ACTIVITY,
  GET_CLIENT_ACTIVITY_ERROR,
  GET_CLIENT_ACTIVITY_SUCCESS,
  GET_CLIENT_BILLS,
  GET_CLIENT_BILLS_ERROR,
  GET_CLIENT_BILLS_SUCCESS,
  GET_CLIENT_FORMS,
  GET_CLIENT_FORMS_ERROR,
  GET_CLIENT_FORMS_SUCCESS,
  GET_CLIENT_INSTALLMENTS,
  GET_CLIENT_INSTALLMENTS_ERROR,
  GET_CLIENT_INSTALLMENTS_SUCCESS,
  GET_CLIENT_SESSIONS,
  GET_CLIENT_SESSIONS_ERROR,
  GET_CLIENT_SESSIONS_SUCCESS,
  UPDATE_CLIENT_PROFILE,
  UPDATE_CLIENT_PROFILE_ERROR,
  UPDATE_CLIENT_PROFILE_SUCCESS,
  GET_CLIENT_ERROR,
  GET_CLIENT_SUCCESS,
  UPLOAD_CLIENT_FILE,
  UPLOAD_CLIENT_FILE_SUCCESS,
  UPLOAD_CLIENT_FILE_ERROR,
} from './constants';
import { CurrentClientState } from './types';

export const initialState: CurrentClientState = {
  loading: {
    client: false,
    clientActivity: false,
    clientBills: false,
    clientForms: false,
    clientInstallments: false,
    clientSessions: false,
    updateClient: false,
    uploadClientFile: false,
  },
  error: {
    client: false,
    clientActivity: false,
    clientBills: false,
    clientForms: false,
    clientInstallments: false,
    clientSessions: false,
    updateClient: false,
    uploadClientFile: false,
  },
  client: null,
  clientActivity: [],
  clientBills: [],
  clientForms: [],
  clientInstallments: [],
  clientSessions: { active_courses: [], courses_history: [] },
  uploadClientFile: [],
};

/* eslint-disable default-case, no-param-reassign */
const currentClientReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_CLIENT:
      draft.loading = { ...draft.loading, client: true };
      break;
    case GET_CLIENT_SUCCESS:
      draft.loading = { ...draft.loading, client: false };
      draft.client = action.client;
      break;
    case GET_CLIENT_ERROR:
      draft.loading = { ...draft.loading, client: false };
      draft.error = { ...draft.error, client: action.error };
      break;

    case GET_CLIENT_ACTIVITY:
      draft.loading = { ...draft.loading, clientActivity: true };
      break;
    case GET_CLIENT_ACTIVITY_SUCCESS:
      draft.loading = { ...draft.loading, clientActivity: false };
      draft.clientActivity = action.clientActivity;
      break;
    case GET_CLIENT_ACTIVITY_ERROR:
      draft.loading = { ...draft.loading, clientActivity: false };
      draft.error = { ...draft.error, clientActivity: action.error };
      break;
    case GET_CLIENT_BILLS:
      draft.loading = { ...draft.loading, clientBills: true };
      break;
    case GET_CLIENT_BILLS_SUCCESS:
      draft.loading = { ...draft.loading, clientBills: false };
      draft.clientBills = action.clientBills;
      break;
    case GET_CLIENT_BILLS_ERROR:
      draft.loading = { ...draft.loading, clientBills: false };
      draft.error = { ...draft.error, clientBills: action.error };
      break;
    case GET_CLIENT_FORMS:
      draft.loading = { ...draft.loading, clientForms: true };
      break;
    case GET_CLIENT_FORMS_SUCCESS:
      draft.loading = { ...draft.loading, clientForms: false };
      draft.clientForms = action.clientForms;
      break;
    case GET_CLIENT_FORMS_ERROR:
      draft.loading = { ...draft.loading, clientForms: false };
      draft.error = { ...draft.error, clientForms: action.error };
      break;
    case GET_CLIENT_INSTALLMENTS:
      draft.loading = { ...draft.loading, clientInstallments: true };
      break;
    case GET_CLIENT_INSTALLMENTS_SUCCESS:
      draft.loading = { ...draft.loading, clientInstallments: false };
      draft.clientInstallments = action.clientInstallments;
      break;
    case GET_CLIENT_INSTALLMENTS_ERROR:
      draft.loading = { ...draft.loading, clientInstallments: false };
      draft.error = { ...draft.error, clientInstallments: action.error };
      break;
    case GET_CLIENT_SESSIONS:
      draft.loading = { ...draft.loading, clientSessions: true };
      break;
    case GET_CLIENT_SESSIONS_SUCCESS:
      console.log(action.clientSessions, 'GET_CLIENT_SESSIONS_SUCCESS');
      draft.loading = { ...draft.loading, clientSessions: false };
      draft.clientSessions = action.clientSessions;
      break;
    case GET_CLIENT_SESSIONS_ERROR:
      draft.loading = { ...draft.loading, clientSessions: false };
      draft.error = { ...draft.error, clientSessions: action.error };
      break;
    case UPDATE_CLIENT_PROFILE:
      draft.loading = { ...draft.loading, updateClient: true };
      break;
    case UPDATE_CLIENT_PROFILE_SUCCESS:
      draft.loading = { ...draft.loading, updateClient: false };
      // draft.client = action.client;
      break;
    case UPDATE_CLIENT_PROFILE_ERROR:
      draft.loading = { ...draft.loading, updateClient: false };
      draft.error = { ...draft.error, updateClient: action.error };
      break;
    case UPLOAD_CLIENT_FILE:
      draft.loading = { ...draft.loading, uploadClientFile: true };
      break;
    case UPLOAD_CLIENT_FILE_SUCCESS:
      draft.loading = { ...draft.loading, uploadClientFile: false };
      draft.uploadClientFile = action.uploadClientFile;
      break;
    case UPLOAD_CLIENT_FILE_ERROR:
      draft.loading = { ...draft.loading, uploadClientFile: false };
      draft.error = { ...draft.error, updateClient: action.error };
      break;
  }
}, initialState);

export default currentClientReducer;
