const scope = 'src/containers/CurrentLead';

export const WebService = {
  GET_LEAD: 'get_staff_client_lead',
  GET_LEAD_ACTIVITY: 'get_staff_client_activity',
  GET_LEAD_INTERESTS: 'get_staff_leads_treatment_interests',
  GET_LEAD_QUOTES: 'get_staff_quotes',
  GDPR_FOR_LEAD: 'get_edit_staff_gdprForClient',
  UPDATE_LEAD_PROFILE: 'update_staff_lead',
  GET_STAFF_LEADS_STATUS: 'get_staff_leads_status',
  ADD_LEAD: 'add_staff_lead',
  GET_STAFF_MARKETING_SOURCES: 'get_staff_marketing_sources',
};

export const GET_LEAD = `${scope}/GET_LEAD`;
export const GET_LEAD_SUCCESS = `${scope}/GET_LEAD_SUCCESS`;
export const GET_LEAD_ERROR = `${scope}/GET_LEAD_ERROR`;

export const GET_LEAD_ACTIVITY = `${scope}/GET_LEAD_ACTIVITY`;
export const GET_LEAD_ACTIVITY_SUCCESS = `${scope}/GET_LEAD_ACTIVITY_SUCCESS`;
export const GET_LEAD_ACTIVITY_ERROR = `${scope}/GET_LEAD_ACTIVITY_ERROR`;

export const GET_LEAD_INTERESTS = `${scope}/GET_LEAD_INTERESTS`;
export const GET_LEAD_INTERESTS_SUCCESS = `${scope}/GET_LEAD_INTERESTS_SUCCESS`;
export const GET_LEAD_INTERESTS_ERROR = `${scope}/GET_LEAD_INTERESTS_ERROR`;

export const GET_LEAD_QUOTES = `${scope}/GET_LEAD_QUOTES`;
export const GET_LEAD_QUOTES_SUCCESS = `${scope}/GET_LEAD_QUOTES_SUCCESS`;
export const GET_LEAD_QUOTES_ERROR = `${scope}/GET_LEAD_QUOTES_ERROR`;

export const UPDATE_LEAD_PROFILE = `${scope}/UPDATE_LEAD_PROFILE`;
export const UPDATE_LEAD_PROFILE_SUCCESS = `${scope}/UPDATE_LEAD_PROFILE_SUCCESS`;
export const UPDATE_LEAD_PROFILE_ERROR = `${scope}/UPDATE_LEAD_PROFILE_ERROR`;

export const GET_STAFF_LEADS_STATUS = `${scope}/GET_STAFF_LEADS_STATUS`;
export const GET_STAFF_LEADS_STATUS_SUCCESS = `${scope}/GET_STAFF_LEADS_STATUS_SUCCESS`;
export const GET_STAFF_LEADS_STATUS_ERROR = `${scope}/GET_STAFF_LEADS_STATUS_ERROR`;

export const GET_STAFF_MARKETING_SOURCES = `${scope}/GET_STAFF_MARKETING_SOURCES`;
export const GET_STAFF_MARKETING_SOURCES_SUCCESS = `${scope}/GET_STAFF_MARKETING_SOURCES_SUCCESS`;
export const GET_STAFF_MARKETING_SOURCES_ERROR = `${scope}/GET_STAFF_MARKETING_SOURCES_ERROR`;

export const ADD_LEAD = `${scope}/ADD_LEAD`;
export const ADD_LEAD_SUCCESS = `${scope}/ADD_LEAD_SUCCESS`;
export const ADD_LEAD_ERROR = `${scope}/ADD_LEAD_ERROR`;
