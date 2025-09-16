import {
  GET_LEADS,
  GET_LEADS_ERROR,
  GET_LEADS_SEARCH_ERROR,
  GET_LEADS_SEARCH_SUCCESS,
  GET_LEADS_SUCCESS,
  GET_SEARCH_LEADS,
  SET_SELECTED_LEAD,
} from './constants';

export function getLeadsAction(payload: any) {
  return { type: GET_LEADS, payload };
}
export function getLeadsSuccessAction(leadsList: any) {
  return { type: GET_LEADS_SUCCESS, leadsList };
}
export function getLeadsErrorAction(error: any) {
  return { type: GET_LEADS_ERROR, error };
}

export function getLeadsSearchAction(payload: any) {
  return { type: GET_SEARCH_LEADS, payload };
}
export function getLeadsSearchSuccessAction(leadsList: any) {
  return { type: GET_LEADS_SEARCH_SUCCESS, leadsList };
}
export function getLeadsSearchErrorAction(error: any) {
  return { type: GET_LEADS_SEARCH_ERROR, error };
}

export function setSelectedLeadAction(lead: any) {
  return { type: SET_SELECTED_LEAD, lead };
}
