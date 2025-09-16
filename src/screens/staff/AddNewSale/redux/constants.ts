/**
 * addServiceToList
 */

const scope = 'app/screen/staff/Bookings/AddNewSale';

export const WS_ACTIONS = {
  WS_PROCESS_CART_ITEMS: 'process_cart_items',
  WS_PROCESS_CART_GENERIC: 'process_cart_generic',
};

export const FILL_SALE_PAYLOAD = `${scope}/FILL_SALE_PAYLOAD`;

export const PROCESS_CART_ITEMS = `${scope}/PROCESS_CART_ITEMS`;
export const PROCESS_CART_ITEMS_SUCCESS = `${scope}/PROCESS_CART_ITEMS_SUCCESS`;
export const PROCESS_CART_ITEMS_ERROR = `${scope}/PROCESS_CART_ITEMS_ERROR`;

export const PROCESS_CART_GENERIC = `${scope}/PROCESS_CART_GENERIC`;
export const PROCESS_CART_GENERIC_SUCCESS = `${scope}/PROCESS_CART_GENERIC_SUCCESS`;
export const PROCESS_CART_GENERIC_ERROR = `${scope}/PROCESS_CART_GENERIC_ERROR`;

export const CLOSE_MODAL = `${scope}/CLOSE_MODAL`;

export const CLEAN_UP = `${scope}/CLEAN_UP`;
