import { createSelector } from 'reselect';
import { RootState } from 'types';
import { initialState } from './reducer';

/**
 * Direct selector to the CurrencyHelper state domain
 */

const selectDomain = (state: RootState) => state.blastContainer || initialState;

/**
 * Other specific selectors
 */

export const selectBundles = createSelector(
  [selectDomain],
  (substate) => substate.bundles,
);

export const selectError = createSelector(
  [selectDomain],
  (substate) => substate.error,
);

export const selectLoading = createSelector(
  [selectDomain],
  (substate) => substate.loading,
);

export const selectInitPayments = createSelector(
  [selectDomain],
  (substate) => substate.initPayment,
);

export const selectCreditBalance = createSelector(
  [selectDomain],
  (substate) => substate.creditBalance,
);
