import {
  ADD_LEAD,
  ADD_LEAD_ERROR,
  ADD_LEAD_SUCCESS,
  GET_LEAD,
  GET_LEAD_ACTIVITY,
  GET_LEAD_ACTIVITY_ERROR,
  GET_LEAD_ACTIVITY_SUCCESS,
  GET_LEAD_ERROR,
  GET_LEAD_INTERESTS,
  GET_LEAD_INTERESTS_ERROR,
  GET_LEAD_INTERESTS_SUCCESS,
  GET_LEAD_QUOTES,
  GET_LEAD_QUOTES_ERROR,
  GET_LEAD_QUOTES_SUCCESS,
  GET_LEAD_SUCCESS,
  GET_STAFF_LEADS_STATUS,
  GET_STAFF_LEADS_STATUS_ERROR,
  GET_STAFF_LEADS_STATUS_SUCCESS,
  GET_STAFF_MARKETING_SOURCES,
  GET_STAFF_MARKETING_SOURCES_ERROR,
  GET_STAFF_MARKETING_SOURCES_SUCCESS,
  UPDATE_LEAD_PROFILE,
  UPDATE_LEAD_PROFILE_ERROR,
  UPDATE_LEAD_PROFILE_SUCCESS,
} from './constants';
import { ILead } from './types';

export function getLeadAction({ id }: { id: string }) {
  console.log(id, 'ID в getLeadAction-------------------------------------');
  return { type: GET_LEAD, id };
}
export function getLeadSuccessAction(lead: ILead) {
  return { type: GET_LEAD_SUCCESS, lead };
}
export function getLeadErrorAction(error: any) {
  return { type: GET_LEAD_ERROR, error };
}

export function getLeadActivityAction({ id }: { id: string }) {
  return { type: GET_LEAD_ACTIVITY, id };
}
export function getLeadActivitySuccessAction(leadActivity: any) {
  return { type: GET_LEAD_ACTIVITY_SUCCESS, leadActivity };
}
export function getLeadActivityErrorAction(error: any) {
  return { type: GET_LEAD_ACTIVITY_ERROR, error };
}

export function getLeadInterestsAction({
  only_treatments_interest_value,
}: {
  only_treatments_interest_value: number;
}) {
  return { type: GET_LEAD_INTERESTS, only_treatments_interest_value };
}
export function getLeadInterestsSuccessAction(leadInterests: any) {
  return { type: GET_LEAD_INTERESTS_SUCCESS, leadInterests };
}
export function getLeadInterestsErrorAction(error: any) {
  return { type: GET_LEAD_INTERESTS_ERROR, error };
}

export function getLeadQuotesAction({ id }: { id: string }) {
  return { type: GET_LEAD_QUOTES, id };
}
export function getLeadQuotesSuccessAction(leadQuotes: any) {
  return { type: GET_LEAD_QUOTES_SUCCESS, leadQuotes };
}
export function getLeadQuotesErrorAction(error: any) {
  return { type: GET_LEAD_QUOTES_ERROR, error };
}

export function updateLeadProfile(payload: any) {
  return { type: UPDATE_LEAD_PROFILE, payload };
}
export function updateLeadProfileSuccessAction(leadActivity: any) {
  return { type: UPDATE_LEAD_PROFILE_SUCCESS, leadActivity };
}
export function updateLeadProfileErrorAction(error: any) {
  return { type: UPDATE_LEAD_PROFILE_ERROR, error };
}

export function getStaffLeadsStatusAction(payload: any) {
  return { type: GET_STAFF_LEADS_STATUS, payload };
}
export function getStaffLeadsStatusSuccessAction(leadsStatus: any) {
  return { type: GET_STAFF_LEADS_STATUS_SUCCESS, leadsStatus };
}
export function getStaffLeadsStatusErrorAction(payload: any) {
  return { type: GET_STAFF_LEADS_STATUS_ERROR, payload };
}

export function getStaffMarketingSourcesAction(payload: any) {
  return { type: GET_STAFF_MARKETING_SOURCES, payload };
}
export function getStaffMarketingSourcesSuccessAction(
  staffMarketingSources: any,
) {
  return { type: GET_STAFF_MARKETING_SOURCES_SUCCESS, staffMarketingSources };
}
export function getStaffMarketingSourcesErrorAction(error: any) {
  return { type: GET_STAFF_MARKETING_SOURCES_ERROR, error };
}

export function addLeadAction(payload: any) {
  return { type: ADD_LEAD, payload };
}
export function addLeadSuccessAction(addLead: any) {
  console.log(addLead, 'SUCCESS');
  return { type: ADD_LEAD_SUCCESS, addLead };
}
export function addLeadErrorAction(error: any) {
  return { type: ADD_LEAD_ERROR, error };
}
