import { createSlice } from '@reduxjs/toolkit';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import reducer, { initialState } from './reducer';
import saga from './saga';
import { BlastContainerState } from './types';
import { makeSelectors } from '../../../utils/makeSeletors';

const key = 'blastContainer';

const useBlastContainerSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
};

export default useBlastContainerSlice;

// export { actions, selectors, reducer };

// import reducer from './reducer';
// import saga from './saga';

// const key = 'bookingDetails';

// const useBookingDetailsSlice = () => {
//   useInjectReducer({ key, reducer });
//   useInjectSaga({ key, saga });
// };

// export interface IuseBookingDetailsSliceProps {}
// export default useBookingDetailsSlice;
