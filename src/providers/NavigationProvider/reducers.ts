import { PayloadAction } from '@reduxjs/toolkit';
import { NavigationProviderState } from './types';

export const initialState: NavigationProviderState = {
  summaryModalVisible: false,
  currentTitle: null,
  currentScreen: '',
  passedParams: null,
};

export default {
  navigate: (
    state: NavigationProviderState,
    {
      payload: { screen, params },
    }: PayloadAction<{ screen: never; params?: any }>,
  ) => {
    state.currentScreen = screen;
    state.passedParams = params;
  },
  goBack: (state: NavigationProviderState, action: PayloadAction<any>) => {},
  reset: (state: NavigationProviderState, action: PayloadAction<any>) => {},
  toggleSummaryModal: (
    state: NavigationProviderState,
    { payload: { visible } }: PayloadAction<{ visible: boolean }>,
  ) => {
    state.summaryModalVisible = visible;
  },
  setCurrentTitle: (
    state: NavigationProviderState,
    { payload: { title } }: PayloadAction<{ title: string | null }>,
  ) => {
    state.currentTitle = title;
  },
};
