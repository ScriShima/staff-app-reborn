const scope = 'src/containers/LeadsList';

export const WebService = {
  GET_LEADS: 'get_staff_leads',
  GET_LEADS_SEARCH: 'get_staff_leads',
};

export const GET_LEADS = `${scope}/GET_LEADS`;
export const GET_LEADS_SUCCESS = `${scope}/GET_LEADS_SUCCESS`;
export const GET_LEADS_ERROR = `${scope}/GET_LEADS_ERROR`;

export const GET_SEARCH_LEADS = `${scope}/GET_LEADS_SEARCH`;
export const GET_LEADS_SEARCH_SUCCESS = `${scope}/GET_LEADS_SEARCH_SUCCESS`;
export const GET_LEADS_SEARCH_ERROR = `${scope}/GET_LEADS_SEARCH_ERROR`;

export const SET_SELECTED_LEAD = `${scope}/SET_SELECTED_LEAD`;
