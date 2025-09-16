import produce from 'immer';
import { ADD_PRODUCT, DELETE_PRODUCT, CLEAN_UP } from './constants';

export const initialState = {
  cardProducts: [],
  totalPrice: 0,
  totalTax: 0,
};

const addedProductsListReducer = produce((draft, action) => {
  switch (action.type) {
    case ADD_PRODUCT:
      console.log(action);
      draft.cardProducts = [...draft.cardProducts, action.product];
      draft.totalPrice = parseFloat(
        draft.cardProducts.reduce((accumulator, currentProduct) => {
          if (+currentProduct.price2) {
            return +accumulator + (+currentProduct.first_installment || 0);
          } else {
            return +accumulator + (+currentProduct.price || 0);
          }
        }, 0),
      ).toFixed(2);
      draft.totalTax = parseFloat(
        draft.cardProducts.reduce((accumulator, currentProduct) => {
          return (
            +accumulator +
            (((+currentProduct.price || 0) * (+currentProduct.tax_value || 0)) /
              100 || 0)
          );
        }, 0),
      ).toFixed(2);
      break;
    case DELETE_PRODUCT:
      if (+draft?.cardProducts[action.index]?.price2) {
        draft.totalPrice = parseFloat(
          draft.totalPrice -
            +draft?.cardProducts[action.index]?.first_installment,
        ).toFixed(2);
      } else {
        draft.totalPrice = parseFloat(
          draft.totalPrice - +draft?.cardProducts[action.index]?.price,
        ).toFixed(2);
      }
      draft.totalTax = parseFloat(
        draft.totalTax -
          (+draft?.cardProducts[action.index]?.price || 0) *
            ((+draft?.cardProducts[action.index]?.tax_value || 0) / 100),
      ).toFixed(2);
      draft.cardProducts.splice(action.index, 1);
      break;
    case CLEAN_UP:
      draft.cardProducts = initialState.cardProducts;
      draft.totalPrice = initialState.totalPrice;
      draft.totalTax = initialState.totalTax;

      break;
  }
}, initialState);

export default addedProductsListReducer;
