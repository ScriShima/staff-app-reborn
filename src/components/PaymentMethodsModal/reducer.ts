import produce from 'immer'
import { OPEN_MODAL, CLOSE_MODAL, FILL_PAYLOAD,
  ADD_PAYMENT_METHOD, ADD_PAYMENT_METHOD_SUCCESS, ADD_PAYMENT_METHOD_ERROR,
  DELETE_PAYMENT_METHOD, DELETE_PAYMENT_METHOD_SUCCESS, DELETE_PAYMENT_METHOD_ERROR,
  MODIFY_PAYMENT_METHOD, MODIFY_PAYMENT_METHOD_SUCCESS, MODIFY_PAYMENT_METHOD_ERROR,
} from './constants'

export const initialState = {
  payload: {},
  isModalOpen: false,
  loading: false,
  error: false,
}

/* eslint-disable default-case, no-param-reassign */
const paymentMethodsModalReducer = produce((draft, action) => {
  switch (action.type) {
    case OPEN_MODAL:
      draft.payload = action.payload
      draft.isModalOpen = true
      break
    case CLOSE_MODAL:
      draft.payload = {}
      draft.isModalOpen = false
      break
    case FILL_PAYLOAD:
      draft.payload = action.payload
      break
    case ADD_PAYMENT_METHOD:
    case DELETE_PAYMENT_METHOD:
    case MODIFY_PAYMENT_METHOD:
      draft.loading = true
      draft.error = false
      break
    case ADD_PAYMENT_METHOD_SUCCESS:
    case DELETE_PAYMENT_METHOD_SUCCESS:
    case MODIFY_PAYMENT_METHOD_SUCCESS:
      draft.payload = action.payload
      draft.loading = false
      draft.error = false
      draft.isModalOpen = false
      break
    case ADD_PAYMENT_METHOD_ERROR:
    case DELETE_PAYMENT_METHOD_ERROR:
    case MODIFY_PAYMENT_METHOD_ERROR:
      draft.loading = false
      draft.error = action.error
      break
    // case DELETE_PAYMENT_METHOD:
    //   draft.loading = true
    //   draft.error = false
    //   break
    // case DELETE_PAYMENT_METHOD_SUCCESS:
    //   draft.payload = action.payload
    //   draft.isModalOpen = false
    //   draft.loading = false
    //   draft.error = false
    //   break
    // case DELETE_PAYMENT_METHOD_ERROR:
    //   draft.loading = false
    //   draft.error = action.error
    //   break
    // case MODIFY_PAYMENT_METHOD:
    //   draft.loading = true
    //   draft.error = false
    //   break
    // case MODIFY_PAYMENT_METHOD_SUCCESS:
    //   draft.payload = action.payload
    //   draft.isModalOpen = false
    //   draft.loading = false
    //   draft.error = false
    //   break
    // case MODIFY_PAYMENT_METHOD_ERROR:
    //   draft.loading = false
    //   draft.error = action.error
    //   break
  }
}, initialState)
export default paymentMethodsModalReducer