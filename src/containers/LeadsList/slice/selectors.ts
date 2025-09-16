import { createSelector } from 'reselect';
import { RootState } from 'types';
import { initialState } from './reducer';

const selectDomain = (state: RootState) => state.leadsList || initialState;

export const selectLeadsList = createSelector(
  [selectDomain],
  (substate) => substate.leadsList,
);
export const selectLoading = createSelector(
  [selectDomain],
  (substate) => substate.loading,
);

export const selectRefreshing = createSelector(
  [selectDomain],
  (substate) => substate.refreshing,
);

export const selectError = createSelector(
  [selectDomain],
  (substate) => substate.error,
);

export const selectOffset = createSelector(
  [selectDomain],
  (substate) => substate.offset,
);

export const selectLimit = createSelector(
  [selectDomain],
  (substate) => substate.limit,
);

export const selectSearchResult = createSelector(
  [selectDomain],
  (substate) => substate.searchResult,
);
