import { AnyAction } from 'redux';
import { call, takeLatest, put } from 'redux-saga/effects';
import { request } from 'utils';
import {
  generateStaffMeetingErrorAction,
  generateStaffMeetingSuccessAction,
} from './actions';
import { GENERATE_STAFF_CS_MEETING, WebService } from './constants';

export function* generateStaffMeeting({ name, email, staff_id }: AnyAction) {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(WebService.GENERATE_STAFF_CS_MEETING, {
        name,
        email,
        staff_id,
      });
    });

    if (['success', 'ok', 'OK'].includes(response.type)) {
      yield put(generateStaffMeetingSuccessAction());
    } else {
      yield put(generateStaffMeetingErrorAction(response.message));
    }
  } catch (error) {
    yield put(generateStaffMeetingErrorAction(error));
  }
}

// Individual exports for testing
export default function* currentClientSaga() {
  yield takeLatest(GENERATE_STAFF_CS_MEETING, generateStaffMeeting);
}
