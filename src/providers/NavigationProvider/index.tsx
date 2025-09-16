import { useInjectReducer, useInjectSaga } from 'redux-injectors';
import saga from './saga';
import reducers, { initialState } from './reducers';
import { makeSelectors } from 'utils/makeSeletors';
import { NavigationProviderState } from './types';
import { createSlice } from '@reduxjs/toolkit';

const key = 'NavigationProvider';

const selectors = makeSelectors<NavigationProviderState>(key, initialState);

const { actions, reducer } = createSlice({
  name: key,
  initialState,
  reducers,
});

export const useNavigationProviderSlice = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });
  return { actions, selectors };
};

export { actions, selectors, reducer };
