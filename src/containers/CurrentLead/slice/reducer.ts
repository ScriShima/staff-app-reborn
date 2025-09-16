import produce from 'immer';

import { CurrentLeadState } from './types';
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

export const initialState: CurrentLeadState = {
  loading: {
    lead: false,
    leadActivity: false,
    updateLead: false,
    leadInterests: false,
    leadQuotes: false,
    leadsStatus: false,
  },
  error: {
    lead: false,
    leadActivity: false,
    updateLead: false,
    leadInterests: false,
    leadQuotes: false,
    leadsStatus: false,
  },
  lead: null,
  leadActivity: [],
  leadInterests: [],
  leadQuotes: [],
  leadsStatus: [],
};

const currentLeadReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_LEAD:
      draft.loading = { ...draft.loading, lead: true };
      break;
    case GET_LEAD_SUCCESS:
      draft.loading = { ...draft.loading, lead: false };
      draft.lead = action.lead;
      break;
    case GET_LEAD_ERROR:
      draft.loading = { ...draft.loading, lead: false };
      draft.error = { ...draft.error, lead: action.error };
      break;

    case GET_LEAD_ACTIVITY:
      draft.loading = { ...draft.loading, leadActivity: true };
      break;
    case GET_LEAD_ACTIVITY_SUCCESS:
      draft.loading = { ...draft.loading, leadActivity: false };
      draft.leadActivity = action.leadActivity;
      break;
    case GET_LEAD_ACTIVITY_ERROR:
      draft.loading = { ...draft.loading, leadActivity: false };
      draft.error = { ...draft.error, leadActivity: action.error };
      break;
    case GET_LEAD_INTERESTS:
      draft.loading = { ...draft.loading, leadInterests: true };
      break;
    case GET_LEAD_INTERESTS_SUCCESS:
      draft.loading = { ...draft.loading, leadInterests: false };
      draft.leadInterests = action.leadInterests;
      break;
    case GET_LEAD_INTERESTS_ERROR:
      draft.loading = { ...draft.loading, leadInterests: false };
      draft.error = { ...draft.error, leadInterests: action.error };
      break;
    case GET_LEAD_QUOTES:
      draft.loading = { ...draft.loading, leadQuotes: true };
      break;
    case GET_LEAD_QUOTES_SUCCESS:
      draft.loading = { ...draft.loading, leadQuotes: false };
      draft.leadQuotes = action.leadQuotes;
      break;
    case GET_LEAD_QUOTES_ERROR:
      draft.loading = { ...draft.loading, leadQuotes: false };
      draft.error = { ...draft.error, leadQuotes: action.error };
      break;
    case UPDATE_LEAD_PROFILE:
      draft.loading = { ...draft.loading, updateLead: true };
      break;
    case UPDATE_LEAD_PROFILE_SUCCESS:
      draft.loading = { ...draft.loading, updateLead: false };
      // draft.client = action.client;
      break;
    case UPDATE_LEAD_PROFILE_ERROR:
      draft.loading = { ...draft.loading, updateLead: false };
      draft.error = { ...draft.error, updateLead: action.error };
      break;
    case GET_STAFF_LEADS_STATUS:
      draft.loading = { ...draft.loading, leadsStatus: true };
      break;
    case GET_STAFF_LEADS_STATUS_SUCCESS:
      draft.loading = { ...draft.loading, leadsStatus: false };
      draft.leadsStatus = action.leadsStatus;
      break;
    case GET_STAFF_LEADS_STATUS_ERROR:
      draft.loading = { ...draft.loading, leadsStatus: false };
      draft.error = { ...draft.error, leadsStatus: action.error };
      break;

    case ADD_LEAD:
      draft.loading = { ...draft.loading, addLead: true };
      break;
    case ADD_LEAD_SUCCESS:
      draft.loading = { ...draft.loading, addLead: false };
      draft.addlead = action.addlead;
      break;
    case ADD_LEAD_ERROR:
      draft.loading = { ...draft.loading, addLead: false };
      draft.error = { ...draft.error, addLead: action.error };
      break;
    case GET_STAFF_MARKETING_SOURCES:
      draft.loading = { ...draft.loading, MarketingSources: true };
      break;
    case GET_STAFF_MARKETING_SOURCES_SUCCESS:
      draft.loading = { ...draft.loading, MarketingSources: false };
      draft.MarketingSources = action.MarketingSources;
      break;
    case GET_STAFF_MARKETING_SOURCES_ERROR:
      draft.loading = { ...draft.loading, MarketingSources: false };
      draft.error = { ...draft.error, MarketingSources: action.error };
      break;
  }
}, initialState);

export default currentLeadReducer;
