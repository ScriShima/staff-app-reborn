import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import reducer from './reducer';
import saga from './saga';

const key = 'rejuvenationList';

const useRejuvenationSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
};

export interface IuseRejuvenationSliceProps {}
export default useRejuvenationSlice;
