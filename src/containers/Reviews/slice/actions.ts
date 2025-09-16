/**
 *
 */
import {
  GET_REVIEWS,
  GET_REVIEWS_ERROR,
  GET_REVIEWS_SUCCESS,
} from './constants';
import { Reviews } from './types';

/*** */
export function getReviewsAction() {
  return { type: GET_REVIEWS };
}
export function getReviewsSuccessAction(reviews: Reviews[]) {
  return { type: GET_REVIEWS_SUCCESS, reviews };
}
export function getReviewsErrorAction(error: any) {
  return { type: GET_REVIEWS_ERROR, error };
}
