import { createSlice } from '@reduxjs/toolkit';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import reducers, { initialState } from './reducers';
import saga from './saga';
import { NotificationContainerState } from './types';
import { makeSelectors } from '../../../utils/makeSeletors';

const key = 'NotificationContainer';

const selectors = makeSelectors<NotificationContainerState>(key, initialState);

const { actions, reducer } = createSlice({
  name: key,
  initialState,
  reducers,
});

export const useNotificationContainerSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
  return { actions, selectors };
};

export { actions, selectors, reducer };
