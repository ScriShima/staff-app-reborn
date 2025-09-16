import { createSelector } from 'reselect';
import { initialState } from './reducer';

/**
 * Direct selector to the addNewSale state domain
 */

const selectAddNewSaleDomain = (state) => state.addNewSale || initialState;

/**
 * Other specific selectors
 */

const makeSelectLoading = createSelector(
  selectAddNewSaleDomain,
  (substate) => substate.loading
);
const makeSelectError = createSelector(
  selectAddNewSaleDomain,
  (substate) => substate.error
);

const makeSelectPayload = createSelector(
  selectAddNewSaleDomain,
  (substate) => substate.payload
);
const makeSelectPaymentPayload = createSelector(
  selectAddNewSaleDomain,
  (substate) => substate.paymentPayload
);

const makeSelectIsPaymentModalOpen = createSelector(
  selectAddNewSaleDomain,
  (substate) => substate.isPaymentModalOpen
);

/**
 * Default selector used by AddNewSale
 */

const makeSelectAddNewSale = () =>
  createSelector(selectAddNewSaleDomain, (substate) => substate);

export default makeSelectAddNewSale;
export {
  selectAddNewSaleDomain,
  makeSelectLoading,
  makeSelectError,
  makeSelectPayload,
  makeSelectPaymentPayload,
  makeSelectIsPaymentModalOpen,
};
