/**
 * @format
 */

if (__DEV__) {
  import('./src/ReactotronConfig').then(() =>
    console.log('Reactotron Configured'),
  );
}
import React, { Component } from 'react';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import configureStore from './src/configureStore';
import { Provider } from 'react-redux';

import messaging from '@react-native-firebase/messaging';

const ComponentApp = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

messaging().setBackgroundMessageHandler(async (remoteMessage) => {});
// import 'react-native-gesture-handler';
const initialState = {};
export const store = configureStore(initialState);
AppRegistry.registerComponent(appName, () => ComponentApp);
