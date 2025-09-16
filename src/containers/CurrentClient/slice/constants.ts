/**
 *
 */

const scope = 'src/containers/CurrentClient';

/*** */

export const WebService = {
  GET_CLIENT: 'get_client',
  GET_CLIENT_ACTIVITY: 'get_staff_client_activity',
  GET_CLIENT_BILLS: 'get_client_bills',
  UPDATE_CLIENT_PROFILE: 'update_client_profile',
  GDPR_FOR_CLIENT: 'get_edit_staff_gdprForClient',
  GET_CLIENT_FORMS: 'get_staff_ClientConsentFormHistory',
  GET_CLIENT_INSTALLMENTS: 'get_installments_courses',
  GET_CLIENT_SESSIONS: 'get_client_track_sessions_courses',
  UPLOAD_CLIENT_FILE: 'upload_client_file',
  DELETE_CLIENT_PROFILE: 'delete_client',
};

/*** */

export const GET_CLIENT = `${scope}/GET_CLIENT`;
export const GET_CLIENT_SUCCESS = `${scope}/GET_CLIENT_SUCCESS`;
export const GET_CLIENT_ERROR = `${scope}/GET_CLIENT_ERROR`;

export const GET_CLIENT_ACTIVITY = `${scope}/GET_CLIENT_ACTIVITY`;
export const GET_CLIENT_ACTIVITY_SUCCESS = `${scope}/GET_CLIENT_ACTIVITY_SUCCESS`;
export const GET_CLIENT_ACTIVITY_ERROR = `${scope}/GET_CLIENT_ACTIVITY_ERROR`;

export const GET_CLIENT_BILLS = `${scope}/GET_CLIENT_BILLS`;
export const GET_CLIENT_BILLS_SUCCESS = `${scope}/GET_CLIENT_BILLS_SUCCESS`;
export const GET_CLIENT_BILLS_ERROR = `${scope}/GET_CLIENT_BILLS_ERROR`;

export const GET_CLIENT_FORMS = `${scope}/GET_CLIENT_FORMS`;
export const GET_CLIENT_FORMS_SUCCESS = `${scope}/GET_CLIENT_FORMS_SUCCESS`;
export const GET_CLIENT_FORMS_ERROR = `${scope}/GET_CLIENT_FORMS_ERROR`;

export const GET_CLIENT_SESSIONS = `${scope}/GET_CLIENT_SESSIONS`;
export const GET_CLIENT_SESSIONS_SUCCESS = `${scope}/GET_CLIENT_SESSIONS_SUCCESS`;
export const GET_CLIENT_SESSIONS_ERROR = `${scope}/GET_CLIENT_SESSIONS_ERROR`;

export const GET_CLIENT_INSTALLMENTS = `${scope}/GET_CLIENT_INSTALLMENTS`;
export const GET_CLIENT_INSTALLMENTS_SUCCESS = `${scope}/GET_CLIENT_INSTALLMENTS_SUCCESS`;
export const GET_CLIENT_INSTALLMENTS_ERROR = `${scope}/GET_CLIENT_INSTALLMENTS_ERROR`;

export const UPDATE_CLIENT_PROFILE = `${scope}/UPDATE_CLIENT_PROFILE`;
export const UPDATE_CLIENT_PROFILE_SUCCESS = `${scope}/UPDATE_CLIENT_PROFILE_SUCCESS`;
export const UPDATE_CLIENT_PROFILE_ERROR = `${scope}/UPDATE_CLIENT_PROFILE_ERROR`;

export const UPLOAD_CLIENT_FILE = `${scope}/UPLOAD_CLIENT_FILE`;
export const UPLOAD_CLIENT_FILE_SUCCESS = `${scope}/UPLOAD_CLIENT_FILE_SUCCESS`;
export const UPLOAD_CLIENT_FILE_ERROR = `${scope}/UPLOAD_CLIENT_FILE_ERROR`;

export const DELETE_CLIENT_PROFILE = `${scope}/DELETE_CLIENT_PROFILE`;
export const DELETE_CLIENT_PROFILE_SUCCESS = `${scope}/DELETE_CLIENT_PROFILE_SUCCESS`;
export const DELETE_CLIENT_PROFILE_ERROR = `${scope}/DELETE_CLIENT_PROFILE_ERROR`;
