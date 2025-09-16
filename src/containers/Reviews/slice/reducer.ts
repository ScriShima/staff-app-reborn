import produce from 'immer';
import { AnyAction } from 'redux';
import {
  GET_REVIEWS,
  GET_REVIEWS_ERROR,
  GET_REVIEWS_SUCCESS,
} from './constants';
import { ReviewsState } from './types';

export const initialState: ReviewsState = {
  error: false,
  loading: false,
  reviews: [],
};

const reviewsReducer = produce((draft, action) => {
  switch (action.type) {
    case GET_REVIEWS:
      draft.loading = true;
      break;
    case GET_REVIEWS_ERROR:
      draft.loading = false;
      draft.error = action.error;
      break;
    case GET_REVIEWS_SUCCESS:
      draft.loading = false;
      draft.reviews = action.reviews;
      break;
  }
}, initialState);

export default reviewsReducer;
