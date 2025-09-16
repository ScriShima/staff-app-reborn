import { createSelector } from 'reselect';
import { RootState } from 'types';
import { initialState } from './reducer';

/**
 * Direct selector to the TaskList state domain
 */

const selectDomain = (state: RootState) =>
  state.rejuvenationList || initialState;

/**
 * Other specific selectors
 */

export const selectRejuvenationImages = createSelector(
  [selectDomain],
  (substate) => substate.rejuvenationImages,
);

export const selectLoading = createSelector(
  [selectDomain],
  (substate) => substate.loading,
);

export const selectError = createSelector(
  [selectDomain],
  (substate) => substate.error,
);
export const selectRejuvenationProducts = createSelector(
  [selectDomain],
  (substate) => substate.rejuvenationProducts,
);
