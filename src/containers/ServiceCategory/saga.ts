import { call, put, takeLatest } from 'redux-saga/effects';
import {
  addServiceCategoryErrorAction,
  addServiceCategorySuccessAction,
  getServiceSectionsErrorAction,
  getServiceSectionsSuccessAction,
} from './actions';
import {
  ACTIONS,
  ADD_SERVICE_CATEGORY,
  GET_SERVICE_SECTIONS,
} from './constants';
import { goBack } from 'utils/rootNavigation';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { request } from 'utils';

export function* addServiceCategory({ payload }) {
  try {
    const response = yield call(async () => {
      return await request.runAction(ACTIONS.WS_ADD_SERVICE_CATEGORY, {
        ...payload,
      });
    });
    if (['error'].includes(response.type)) {
      yield put(addServiceCategoryErrorAction(response));
    } else {
      Toast.show({
        text1: 'Service category well added!',
        type: 'success',
        visibilityTime: 3000,
      });

      yield goBack();
      yield put(addServiceCategorySuccessAction(response));
    }
  } catch (error) {
    yield put(addServiceCategoryErrorAction(error));
  }
}

export function* getServiceSections() {
  try {
    const { data: response } = yield call(async () => {
      return await request.runAction(ACTIONS.WS_GET_SERVICE_SECTIONS, {});
    });
    if (['success'].includes(response?.type)) {
      yield put(getServiceSectionsSuccessAction(response?.data));
    } else {
      yield put(getServiceSectionsErrorAction(response));
    }
  } catch (error) {
    yield put(getServiceSectionsErrorAction(error));
  }
}

// Individual exports for testing
export default function* addCategorySaga() {
  yield takeLatest(ADD_SERVICE_CATEGORY, addServiceCategory);
  yield takeLatest(GET_SERVICE_SECTIONS, getServiceSections);
}
