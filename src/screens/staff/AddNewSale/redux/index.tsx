import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import reducer from './reducer';
import saga from './saga';

const key = 'addNewSale';

const useAddNewSaleSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
};

export interface IuseAddNewSaleSliceProps {}
export default useAddNewSaleSlice;
