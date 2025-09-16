import produce from 'immer';
import {
  GENERATE_STAFF_CS_MEETING,
  GENERATE_STAFF_CS_MEETING_ERROR,
  GENERATE_STAFF_CS_MEETING_SUCCESS,
} from './constants';
import { CurrentClientState } from './types';

export const initialState: CurrentClientState = {
  loading: { meetingGenerate: false },
  error: { meetingGenerate: false },
};

/* eslint-disable default-case, no-param-reassign */
const currentClientReducer = produce((draft, action) => {
  switch (action.type) {
    case GENERATE_STAFF_CS_MEETING:
      draft.loading = { ...draft.loading, meetingGenerate: true };
      break;
    case GENERATE_STAFF_CS_MEETING_SUCCESS:
      draft.loading = { ...draft.loading, meetingGenerate: false };
      break;
    case GENERATE_STAFF_CS_MEETING_ERROR:
      draft.loading = { ...draft.loading, meetingGenerate: false };
      draft.error = { ...draft.error, meetingGenerate: action.error };
      break;
  }
}, initialState);

export default currentClientReducer;
