import React, { useEffect, useState } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';

import AuthHelperContainer from 'containers/AuthHelper';
import useTheme from 'hooks/useTheme';
import InitialNavigator from 'navigators/InitialNavigator';
import CurrencyHelperContainer from 'containers/CurrencyHelper';
import useCurrentBookingSlice from 'containers/CurrentBooking/slice';
import useCurrentTaskSlice from 'containers/CurrentTask/slice';
import useStaffListSlice from 'containers/StaffList/slice';
import { GetMessagingTokenAction } from 'containers/AuthHelper/slice/actions';
import Toast from 'react-native-toast-message';
import { addProductAction } from 'containers/AddedProductsList/actions';
import { cleanUpAction } from 'screens/staff/AddNewSale/redux/actions';
import { DeviceEventEmitter, PermissionsAndroid } from 'react-native';
import AddedProductsList from 'containers/AddedProductsList';
import messaging, { firebase } from '@react-native-firebase/messaging';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';
import { useNavigation } from '@react-navigation/native';
import { navigateAction } from 'providers/NavigationProvider/actions';
import { SCREENS } from 'navigators/constants';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import { loadState, saveState } from 'utils/localStorage';
import { useNavigationProviderSlice } from 'providers/NavigationProvider';
import { selectToken } from 'containers/AuthHelper/slice/selectors';
import { Notification } from 'react-native-notifications';
import { useToast } from 'native-base';

const App: React.FC<IAppProps> = (props) => {
  const theme = useTheme();
  // const navigation = useNavigation();
  useCurrentBookingSlice();
  useCurrentTaskSlice();
  const dispatch = useDispatch();
  const [notificationData, setNotificationData] = useState(null);

  const addServiceToList = (service: any) =>
    dispatch(addProductAction({ ...service, type: 'service' }));

  useEffect(() => {
    dispatch(GetMessagingTokenAction());
    const addServiceListener = DeviceEventEmitter.addListener(
      'add_service',
      addServiceToList,
    );

    return () => {
      dispatch(cleanUpAction());
      addServiceListener.remove();
    };
  }, []);

  const [loading, setLoading] = useState(true);
  const userToken = useSelector(selectToken);

  const { actions: notificationsActions } = useNotificationContainerSlice();
  const { actions: navigationActions, selectors: navigationSelectors } =
    useNavigationProviderSlice();

  async function registerToken() {
    await messaging().registerDeviceForRemoteMessages();

    const token = await messaging().getToken();
    console.log(token, 'FCM TOKEN------------------------------------');
    dispatch(notificationsActions.addNotificationToken({ token }));
  }

  const checkAndRequestNotificationPermission = async () => {
    const permission = PERMISSIONS.ANDROID.POST_NOTIFICATIONS;

    try {
      const result = await check(permission);

      if (result === RESULTS.DENIED) {
        const requestResult = await request(permission);

        if (requestResult === RESULTS.GRANTED) {
          console.log('Permission granted');
        }
      } else if (result === RESULTS.GRANTED) {
        console.log('Permission has already been received');
      }
    } catch (error) {
      console.log('Error:', error);
    }
  };

  useEffect(() => {
    registerToken();
    checkAndRequestNotificationPermission();

    // function unsubscribe() {
    //   messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    //     if (!remoteMessage.data || !remoteMessage.notification) return;
    //     if (remoteMessage.data.clear) {
    //       await saveState('notifications', []);
    //       return;
    //     }
    //     const notification = {
    //       title: remoteMessage.notification.title,
    //       text: remoteMessage.notification.body,
    //       data: remoteMessage.data,
    //     };

    //     const notificationsState = await loadState('notifications');
    //     console.log(notificationsState, 'BACKGROUND MESSAGE');
    //     await saveState('notifications', [
    //       ...(notificationsState || []),
    //       notification,
    //     ]);

    //     dispatch(
    //       notificationsActions.addNotifications({
    //         notification,
    //       }),
    //     );
    //   });
    //   messaging().onMessage(async (remoteMessage: any) => {
    //     if (remoteMessage.data.clear) {
    //       await saveState('notifications', []);
    //       return;
    //     }
    //     const notification = {
    //       title: remoteMessage.notification.title,
    //       text: remoteMessage.notification.body,
    //       data: remoteMessage.data,
    //     };

    //     const notificationsState = await loadState('notifications');
    //     console.log(notificationsState, 'ON MESSAGE');
    //     await saveState('notifications', [
    //       ...(notificationsState || []),
    //       notification,
    //     ]);

    //     dispatch(
    //       notificationsActions.addNotifications({
    //         notification,
    //       }),
    //     );
    //   });
    // }
    // unsubscribe();

    // return unsubscribe;
  }, []);

  useEffect(() => {
    const redirectToScreenFromNotificationExists = async () => {
      const notificationState = await loadState('notifications');

      if (userToken && notificationState && notificationState.length > 0) {
        const notification = notificationState;
        setNotificationData(notification);
      }
    };

    redirectToScreenFromNotificationExists();
  }, []);

  useEffect(() => {
    console.log(userToken, 'TOKEN');
    console.log(notificationData, 'DATA');
    if (userToken && notificationData) {
      redirectToScreenFromNotification(notificationData);
      saveState('notifications', []);
    }
  }, [userToken, notificationData]);

  function redirectToScreenFromNotification(notification: any) {
    switch (notification.item_type) {
      case 'appointment':
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.BOOKING_DETAILS as never,
            params: { bookingId: notification.item_id },
          }),
        );
        break;
      case 'new_payment':
        console.log(notification.client_id, 'CLIENT_ID');
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.CLIENT_DETAILS as never,
            params: {
              clientId: notification.item_id,
              initialRouteName: 'Invoices',
            },
          }),
        );
        break;
      case 'task':
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.TASKS as never,
          }),
        );
        break;
      case 'lead':
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.BOOKING_DETAILS as never,
            params: { bookingId: notification.item_id },
          }),
        );
        break;
      case 'email':
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.NEWS_FEED as never,
            params: { initialRouteName: 'Received Email' },
          }),
        );
        break;
      case 'sms':
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.NEWS_FEED as never,
            params: { initialRouteName: 'Received SMS' },
          }),
        );
        break;
    }
    setNotificationData(null);
  }

  // async function checkInitialNotification() {
  //   const remoteMessage = await messaging().getInitialNotification();
  //   if (remoteMessage) {
  //     console.log(remoteMessage.data);
  //   }
  // }

  useEffect(() => {
    messaging().onNotificationOpenedApp((remoteMessage: any) => {
      if (remoteMessage) {
        console.log(remoteMessage, 'REMOTE MESSAGE opened app');
        setNotificationData(remoteMessage.data);
        remoteMessage.clear;
      }
    });

    messaging()
      .getInitialNotification()
      .then((remoteMessage: any) => {
        if (remoteMessage) {
          console.log(remoteMessage, 'REMOTE MESSAGE inital notification');
          setNotificationData(remoteMessage.data);
          remoteMessage.clear;
        }
      });
  }, []);

  return (
    <>
      <AddedProductsList />
      <AuthHelperContainer />
      <CurrencyHelperContainer />
      <InitialNavigator />
      <Toast />
    </>
  );
};
export interface IAppProps {}
export { App };
function messagingError() {
  throw new Error('Function not implemented.');
}
