import { createSelector } from 'reselect';
import { initialState } from './reducer';

/**
 * Direct selector to the paymentTypes state domain
 */

const selectPaymentTypesDomain = (state) => state.paymentTypes || initialState;

/**
 * Other specific selectors
 */

const makeSelectPaymentMethods = createSelector(
  selectPaymentTypesDomain,
  (substate) => substate.paymentMethods
);
const makeSelectLoading = createSelector(
  selectPaymentTypesDomain,
  (substate) => substate.loading
);
const makeSelectError = createSelector(
  selectPaymentTypesDomain,
  (substate) => substate.error
);

/**
 * Default selector used by PaymentTypes
 */

const makeSelectPaymentTypes = () =>
  createSelector(selectPaymentTypesDomain, (substate) => substate);

export default makeSelectPaymentTypes;
export {
  selectPaymentTypesDomain,
  makeSelectLoading,
  makeSelectError,
  makeSelectPaymentMethods,
};
