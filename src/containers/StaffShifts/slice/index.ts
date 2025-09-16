import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import reducer from './reducer';
import saga from './saga';

const key = 'staffShifts';

const useStaffShiftsSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
};

export interface IuseStaffShiftsSliceProps {}
export default useStaffShiftsSlice;
