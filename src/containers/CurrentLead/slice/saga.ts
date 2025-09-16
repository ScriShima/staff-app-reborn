import { call, put, take, takeLatest } from 'redux-saga/effects';
import {
  ADD_LEAD,
  GET_LEAD,
  GET_LEAD_ACTIVITY,
  GET_LEAD_INTERESTS,
  GET_LEAD_QUOTES,
  GET_STAFF_LEADS_STATUS,
  GET_STAFF_MARKETING_SOURCES,
  UPDATE_LEAD_PROFILE,
  WebService,
} from './constants';
import { AnyAction } from 'redux';
import { request } from 'utils';
import {
  addLeadErrorAction,
  addLeadSuccessAction,
  getLeadActivityErrorAction,
  getLeadActivitySuccessAction,
  getLeadErrorAction,
  getLeadInterestsErrorAction,
  getLeadInterestsSuccessAction,
  getLeadQuotesErrorAction,
  getLeadQuotesSuccessAction,
  getLeadSuccessAction,
  getStaffLeadsStatusErrorAction,
  getStaffLeadsStatusSuccessAction,
  updateLeadProfileErrorAction,
  updateLeadProfileSuccessAction,
} from './actions';

export function* getLead({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_LEAD, {
        id,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getLeadSuccessAction(response.data));
    } else {
      yield put(getLeadErrorAction(response.message));
    }
  } catch (error) {
    yield put(getLeadErrorAction(error));
  }
}

export function* getLeadActivity({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_LEAD_ACTIVITY, {
        id,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getLeadActivitySuccessAction(response.data));
    } else {
      yield put(getLeadActivityErrorAction(response.message));
    }
  } catch (error) {
    yield put(getLeadActivityErrorAction(error));
  }
}

export function* getLeadInterests({
  only_treatments_interest_value,
}: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_LEAD_INTERESTS, {
        only_treatments_interest_value: only_treatments_interest_value,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getLeadInterestsSuccessAction(response.data));
    } else {
      yield put(getLeadInterestsErrorAction(response.message));
    }
  } catch (error) {
    yield put(getLeadInterestsErrorAction(error));
  }
}

export function* getLeadQuotes({ id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_LEAD_QUOTES, {
        id: id,
        limit: 100,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getLeadQuotesSuccessAction(response.data));
    } else {
      yield put(getLeadQuotesErrorAction(response.message));
    }
  } catch (error) {
    yield put(getLeadQuotesErrorAction(error));
  }
}

export function* updateLeadProfile({ payload }: AnyAction) {
  try {
    yield call(async () => {
      return await request.runAction(WebService.GDPR_FOR_LEAD, {
        ...payload.gdpr,
      });
    });

    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.UPDATE_LEAD_PROFILE, {
        ...payload.payload,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(updateLeadProfileSuccessAction(response.data));
    } else {
      yield put(updateLeadProfileErrorAction(response.message));
    }
  } catch (error) {
    yield put(updateLeadProfileErrorAction(error));
  }
}

export function* getLeadsStatus({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_STAFF_LEADS_STATUS, {
        ...payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getStaffLeadsStatusSuccessAction(response.data));
    } else {
      yield put(getStaffLeadsStatusErrorAction(response.message));
    }
  } catch (error) {
    yield put(getStaffLeadsStatusErrorAction(error));
  }
}

export function* addLead({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.ADD_LEAD, {
        ...payload.payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(addLeadSuccessAction(response.data));
    } else {
      yield put(addLeadErrorAction(response.message));
    }
  } catch (error) {
    yield put(addLeadErrorAction(error));
  }
}
export function* getStaffMarketingSources({ payload }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GET_STAFF_MARKETING_SOURCES, {
        payload,
      });
    });
    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(getStaffLeadsStatusSuccessAction(response.data));
    } else {
      yield put(getStaffLeadsStatusErrorAction(response.message));
    }
  } catch (error) {
    yield put(getStaffLeadsStatusErrorAction(error));
  }
}

export default function* currentLeadSaga() {
  yield takeLatest(GET_LEAD, getLead);
  yield takeLatest(GET_LEAD_ACTIVITY, getLeadActivity);
  yield takeLatest(GET_LEAD_INTERESTS, getLeadInterests);
  yield takeLatest(GET_LEAD_QUOTES, getLeadQuotes);
  yield takeLatest(UPDATE_LEAD_PROFILE, updateLeadProfile);
  yield takeLatest(GET_STAFF_LEADS_STATUS, getLeadsStatus);
  yield takeLatest(ADD_LEAD, addLead);
  yield takeLatest(GET_STAFF_MARKETING_SOURCES, getStaffMarketingSources);
}
