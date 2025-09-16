import { RootState } from 'types';
import { initialState } from './reducer';
import { createSelector } from 'reselect';

const selectDomain = (state: RootState) => state.currentLead || initialState;

export const selectLead = createSelector(
  [selectDomain],
  (substate) => substate.lead,
);

export const selectLeadActivity = createSelector(
  [selectDomain],
  (substate) => substate.leadActivity,
);

export const selectLeadInterests = createSelector(
  [selectDomain],
  (substate) => substate.leadInterests,
);

export const selectLeadQuotes = createSelector(
  [selectDomain],
  (substate) => substate.leadQuotes,
);

export const selectLoading = createSelector(
  [selectDomain],
  (substate) => substate.loading,
);

export const selectError = createSelector(
  [selectDomain],
  (substate) => substate.error,
);

export const selectLeadsStatus = createSelector(
  [selectDomain],
  (substate) => substate.leadsStatus,
);

export const selectAddLead = createSelector(
  [selectDomain],
  (substate) => substate.addlead,
);
