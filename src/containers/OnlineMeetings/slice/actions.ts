/**
 *
 */

import {
  GENERATE_STAFF_CS_MEETING,
  GENERATE_STAFF_CS_MEETING_SUCCESS,
  GENERATE_STAFF_CS_MEETING_ERROR,
} from './constants';

export function generateStaffMeetingAction({
  name,
  email,
  staff_id,
}: {
  name: string;
  email: string;
  staff_id: string;
}) {
  return { type: GENERATE_STAFF_CS_MEETING, name, email, staff_id };
}
export function generateStaffMeetingSuccessAction() {
  return { type: GENERATE_STAFF_CS_MEETING_SUCCESS };
}
export function generateStaffMeetingErrorAction(error: any) {
  return { type: GENERATE_STAFF_CS_MEETING_ERROR, error };
}
