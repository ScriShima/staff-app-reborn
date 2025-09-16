import { createSelector } from 'reselect'
import { initialState } from './reducer'

const selectAddedProductsListDomain = (state) => state.addedProductsList || initialState
const makeSelectCardProducts = createSelector(selectAddedProductsListDomain, (substate) => substate.cardProducts)
const makeSelectTotalPrice = createSelector(selectAddedProductsListDomain, (substate) => substate.totalPrice)
const makeSelectTotalTax = createSelector(selectAddedProductsListDomain, (substate) => substate.totalTax)
const makeSelectAddedProductsList = () => createSelector(selectAddedProductsListDomain, (substate) => substate)

export default makeSelectAddedProductsList
export {
  selectAddedProductsListDomain,
  makeSelectCardProducts,
  makeSelectTotalPrice,
  makeSelectTotalTax,
}