import { call, put, select, takeLatest } from 'redux-saga/effects';
import {
  processCartItemsErrorAction,
  processCartItemsSuccessAction,
  processGenericPaymentErrorAction,
  processGenericPaymentSuccessAction,
} from './actions';
import {
  PROCESS_CART_GENERIC,
  PROCESS_CART_ITEMS,
  WS_ACTIONS,
} from './constants';
import { Dimensions } from 'react-native';
import { request } from 'utils';
import { makeSelectCardProducts } from 'containers/AddedProductsList/selectors';
import { makeSelectPayload } from './selectors';
import { goBack, navigate } from 'utils/rootNavigation';
import { SCREENS } from 'navigators/constants';
import { cleanUpAction } from 'containers/AddedProductsList/actions';
import { cleanUpAction as cleanUpActionSale } from './actions';
import { useSelector } from 'react-redux';
import { selectCourseCategory } from 'containers/CoursesList/slice/selectors';

export function* processCartItems() {
  try {
    const servicesProducts = yield select(makeSelectCardProducts);
    const checkoutPayload = yield select(makeSelectPayload);
    let services_products: any[] = [];
    const SelectedCourses = yield select(selectCourseCategory);
    const courses = SelectedCourses?.map((course) => course.id);
    let memberships: any[] = [];
    console.log(courses, 'COURSES');
    for (let i = 0; i < servicesProducts.length; i++) {
      if (
        servicesProducts[i].type === 'product' ||
        servicesProducts[i].type === 'service'
      ) {
        services_products.push(servicesProducts[i].id);
      }
      if (servicesProducts[i].type === 'membership') {
        memberships.push(servicesProducts[i].id);
      }
    }
    const client_id = checkoutPayload?.client?.clientId;
    let { data: response } = yield call(async () => {
      return await request.runAction(WS_ACTIONS.WS_PROCESS_CART_ITEMS, {
        services_products,
        courses,
        memberships,
        client_id,
      });
    });
    if (['success', 'OK'].includes(response?.type)) {
      yield put(processCartItemsSuccessAction(response?.data));
      yield put(cleanUpActionSale());
      yield put(cleanUpAction());
      // yield goBack();
      // yield goBack();
      // yield navigate(SCREENS.SALE_INVOICE, {
      //   invoice: response.data,
      //   client_id: client_id,
      // });
    } else {
      yield put(
        processCartItemsErrorAction({ message: 'Failed to get payment link!' }),
      );
    }
  } catch (error) {
    yield put(processCartItemsErrorAction(error));
  }
}

export function* processCartGeneric({ payload }) {
  try {
    const servicesProducts = yield select(makeSelectCardProducts);
    const checkoutPayload = yield select(makeSelectPayload);
    const SelectedCourses = yield select(selectCourseCategory);
    console.log(
      SelectedCourses,
      'SELECTED COURSES_------------------------------------',
    );
    const updated_cart_items = servicesProducts?.map(
      (item: { id: any; type: any; title: any; pay_full: any; price: any }) => {
        return {
          id: item.id,
          type: item.type,
          title: item.title,
          quantity: 1,
          pay_full: item.pay_full,
          price: item.price,
        };
      },
    );
    const cart_items = [...updated_cart_items];
    SelectedCourses.forEach((item) => {
      cart_items.push({
        id: item.id,
        type: 'course',
        title: item.title,
        quantity: 1,
        pay_full: 'full',
        price: item.full_price || item.price,
      });
    });
    const client_id = checkoutPayload?.client?.clientId;
    const { data: response } = yield call(async () => {
      return await request.runAction(WS_ACTIONS.WS_PROCESS_CART_GENERIC, {
        ...payload,
        cart_items,
        client_id,
      });
    });
    if (['success', 'OK', 'ok'].includes(response?.type)) {
      yield put(processGenericPaymentSuccessAction(response?.data));
      yield put(cleanUpActionSale());
      yield put(cleanUpAction());
      yield goBack();
      yield goBack();

      yield navigate(SCREENS.SALE_INVOICE, {
        invoice: response.data,
        client_id: client_id,
      });
    } else {
      yield put(
        processGenericPaymentErrorAction({
          message: 'Failed to Proceed Payment!',
        }),
      );
    }
  } catch (error) {
    yield put(processGenericPaymentErrorAction(error));
  }
}

export default function* addNewSaleSaga() {
  yield takeLatest(PROCESS_CART_ITEMS, processCartItems);
  yield takeLatest(PROCESS_CART_GENERIC, processCartGeneric);
}
