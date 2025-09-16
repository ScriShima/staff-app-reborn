import { createSelector } from 'reselect'
import { initialState } from './reducer'

const selectPaymentMethodsModalDomain = (state) => state.paymentMethodsModal || initialState
const makeSelectLoading = createSelector(selectPaymentMethodsModalDomain, (substate) => substate.loading)
const makeSelectError = createSelector(selectPaymentMethodsModalDomain, (substate) => substate.error)
const makeSelectPayload = createSelector(selectPaymentMethodsModalDomain, (substate) => substate.payload)
const makeSelectIsPaymentMethodModalOpen = createSelector(selectPaymentMethodsModalDomain, (substate) => substate.isModalOpen)
const makeSelectPaymentMethodsModal = () => createSelector(selectPaymentMethodsModalDomain, (substate) => substate)

export default makeSelectPaymentMethodsModal
export {
  selectPaymentMethodsModalDomain,
  makeSelectLoading,
  makeSelectError,
  makeSelectPayload,
  makeSelectIsPaymentMethodModalOpen,
}