type StaffShift = {
  id: string;
  staff_id: string;
  shift_date: string;
  time_in_set: string;
  time_out_set: string;
};

export interface StaffShiftsState {
  loading: boolean;
  error: any;
  staffShifts: Array<StaffShift>;
}
