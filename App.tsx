import React, { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { LanguageProvider } from 'providers/LanguageProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import messaging, { firebase } from '@react-native-firebase/messaging';

import { Provider as PaperProvider } from 'react-native-paper';

import ThemeProvider from 'providers/ThemeProvider';
import AlertsProvider from 'providers/AlertsProvider';

import { App } from 'containers/App';
import configureStore from './src/configureStore';
// import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import { LogBox, PermissionsAndroid } from 'react-native';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';

import { AnySchema } from 'yup';
import { Platform } from 'react-native';
import { loadState, saveState } from 'utils/localStorage';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';
import { SCREENS } from 'navigators/constants';
import { NativeBaseProvider } from 'native-base';
LogBox.ignoreLogs([
  "[react-native-gesture-handler] Seems like you're using an old API with gesture components, check out new Gestures system!",
]);

export type IAppProps = {};

const initialState = {};
export const store = configureStore(initialState);

let firebaseConfig = {
  apiKey: 'AIzaSyAlxU9N_J7Df5f9oR87sbjeYkUtCwYCaFg',
  authDomain: 'cs-bk-cs.firebaseapp.com',
  databaseURL: 'https://cs-bk-cs.firebaseio.com',
  projectId: 'cs-bk-cs',
  storageBucket: 'cs-bk-cs.appspot.com',
  messagingSenderId: '298030132448',
  appId:
    Platform.OS === 'ios'
      ? '1:298030132448:ios:ec59f3f374eb6b46a07485'
      : '1:298030132448:android:0b98608b5fae36ada07485',
  measurementId: 'G-28M046WVJ0',
  // measurementId: "G-measurement-id",
};
// firebase.initializeApp(firebaseConfig);

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

PushNotification.configure({
  onRegister: function (token: any) {},
  onNotification: function (notification: any) {
    notification.finish(PushNotificationIOS.FetchResult.NoData);
  },
  onAction: function (notification: any) {},
  onRegistrationError: function (err: any) {
    console.error(err.message, err);
  },
  permissions: {
    alert: true,
    badge: true,
    sound: true,
  },
  popInitialNotification: true,
  requestPermissions: true,
});

export const app: React.FC<IAppProps> = () => {
  const config = {}; // Ваш конфиг NativeBase
  const currentBreakpoint = 0; // Текущий breakpoint
  const theme = {}; // Ваша тема NativeBase
  // const navigationRef = React.useRef();

  return (
    <LanguageProvider>
      <SafeAreaProvider>
        <AlertsProvider>
          <PaperProvider>
            <ThemeProvider>
              <NativeBaseProvider>
                <App />
              </NativeBaseProvider>
            </ThemeProvider>
          </PaperProvider>
        </AlertsProvider>
      </SafeAreaProvider>
    </LanguageProvider>
  );
};

export default app;
