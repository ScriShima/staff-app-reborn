import produce from 'immer';
import {
  GET_LEADS,
  GET_LEADS_SUCCESS,
  GET_LEADS_ERROR,
  GET_SEARCH_LEADS,
  GET_LEADS_SEARCH_SUCCESS,
  GET_LEADS_SEARCH_ERROR,
} from './constants';

import { LeadsListState } from './types';

export const initialState: LeadsListState = {
  loading: false,
  refreshing: false,
  error: false,
  search: '',
  leadsList: [],
  searchResult: [],
  offset: 0,
  limit: 10,
  selectedLead: null,
  blastMessage: {
    text: '',
    service: null,
  },
};

const LeadsListReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_LEADS:
    case GET_SEARCH_LEADS:
      if (action.payload.firstPage) {
        draft.leadsList = [];
        draft.offset = 0;
        draft.loading = true;
      } else {
        draft.refreshing = true;
      }
      break;
    case GET_LEADS_SUCCESS:
      draft.loading = false;
      draft.refreshing = false;
      draft.leadsList = draft.leadsList.concat(action.leadsList);
      draft.offset = draft.offset + 10;
      break;
    case GET_LEADS_SEARCH_SUCCESS:
      draft.loading = false;
      draft.refreshing = false;
      draft.leadsList = draft.leadsList.concat(action.leadsList);
      draft.offset = draft.offset + 10;
      break;
    case GET_LEADS_ERROR:
    case GET_LEADS_SEARCH_ERROR:
      draft.loading = false;
      draft.refreshing = false;
      draft.error = action.error;
      break;
  }
}, initialState);

export default LeadsListReducer;
