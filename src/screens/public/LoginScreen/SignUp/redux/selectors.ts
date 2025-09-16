import { createSelector } from 'reselect'
import { initialState } from './reducer'

const selectStaffRegisterDomain = (state) => state.staffRegister || initialState
const makeSelectLoading = createSelector(selectStaffRegisterDomain, (substate) => substate.loading)
const makeSelectError = createSelector(selectStaffRegisterDomain, (substate) => substate.error)
const makeSelectPayload = createSelector(selectStaffRegisterDomain, (substate) => substate.payload)
const makeSelectStaffRegister = () => createSelector(selectStaffRegisterDomain, (substate) => substate)

export default makeSelectStaffRegister
export {
  selectStaffRegisterDomain,
  makeSelectLoading,
  makeSelectError,
  makeSelectPayload,
}