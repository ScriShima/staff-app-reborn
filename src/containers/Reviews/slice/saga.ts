import { AnyAction } from 'redux';
import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';

import { getReviewsErrorAction, getReviewsSuccessAction } from './actions';

import { GET_REVIEWS, WebService } from './constants';
import { request } from 'utils';

export function* getReviews() {
  console.log('a getReviews SAgA');
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_REVIEWS, {
        offset: 0,
        limit: 100,
      });
    });

    yield put(getReviewsSuccessAction(response.data));
  } catch (error) {
    console.log(error);

    yield put(getReviewsErrorAction(error));
  }
}

// Individual exports for testing
export default function* newsfeedListSaga() {
  // See example in containers/HomePage/saga.js
  yield takeLatest(GET_REVIEWS, getReviews);
}
