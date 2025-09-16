import { AnyAction } from 'redux';
import { takeLatest } from 'redux-saga/effects';
import { goBack, navigate, reset } from 'utils/rootNavigation';
import { NAVIGATE_ACTION } from './constants';
import { NAVIGATORS } from 'navigators/constants';
import { actions } from '.';

export function* navigateAction({ payload: { screen, params } }: AnyAction) {
  try {
    navigate(screen as never, params);
  } catch (error) {}
}
export function* goBackAction() {
  try {
    goBack();
  } catch (error) {}
}

export function* resetAction() {
  try {
    reset(NAVIGATORS.MENU as never);
  } catch (error) {}
}

export default function* Saga() {
  yield takeLatest(actions.navigate, navigateAction);
  yield takeLatest(actions.goBack, goBackAction);
  yield takeLatest(actions.reset, resetAction);
}
