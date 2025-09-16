import { createSelector } from 'reselect';
import { RootState } from 'types';
import { initialState } from './reducer';

/**
 * Direct selector to the AppointmentsList state domain
 */

const selectDomain = (state: RootState) => state.currentClient || initialState;

/**
 * Other specific selectors
 */

export const selectClient = createSelector(
  [selectDomain],
  (substate) => substate.client,
);

export const selectClientActivity = createSelector(
  [selectDomain],
  (substate) => substate.clientActivity,
);

export const selectClientBills = createSelector(
  [selectDomain],
  (substate) => substate.clientBills,
);
export const selectClientForms = createSelector(
  [selectDomain],
  (substate) => substate.clientForms,
);
export const selectClientInstallments = createSelector(
  [selectDomain],
  (substate) => substate.clientInstallments,
);
export const selectClientSessions = createSelector(
  [selectDomain],
  (substate) => substate.clientSessions,
);
export const selectLoading = createSelector(
  [selectDomain],
  (substate) => substate.loading,
);

export const selectError = createSelector(
  [selectDomain],
  (substate) => substate.error,
);
export const selectClientFile = createSelector(
  [selectDomain],
  (substate) => substate.uploadClientFile,
);
