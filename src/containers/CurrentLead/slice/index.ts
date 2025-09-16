import { useInjectReducer, useInjectSaga } from 'redux-injectors';
import reducer from './reducer';
import saga from './saga';
const key = 'currentLead';

const useCurrentLeadSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
};

export default useCurrentLeadSlice;
