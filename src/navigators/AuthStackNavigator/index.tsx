import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from 'screens/public/LoginScreen';
import { SCREENS } from 'navigators/constants';
import GoogleWebView from '../../screens/public/GoogleWebView';
import StaffRegister from 'screens/public/LoginScreen/SignUp';
import useTheme from 'hooks/useTheme';
import TermsScreen from 'screens/public/LoginScreen/SignUp/Webview/Terms';
import OnBoarding from 'screens/public/OnBoarding';
import BookingDetailsScreen from 'screens/staff/BookingDetailsScreen';
const Stack = createStackNavigator();

export const AuthStackNavigator = () => {
  const theme = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: theme.colors.background,
        },

        headerStyle: {
          backgroundColor: theme.colors.background,
          ...theme.defaultShadow,
        },
        headerTitleStyle: { color: theme.colors.textColor },
      }}
      initialRouteName={SCREENS.LOGIN}>
      <Stack.Screen name={SCREENS.ONBOARDING} component={OnBoarding} />

      <Stack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
      <Stack.Screen name={SCREENS.REGISTER} component={StaffRegister} />
      <Stack.Screen name={SCREENS.TERMS} component={TermsScreen} />

      <Stack.Screen name={SCREENS.GOOGLE_WEB} component={GoogleWebView} />
    </Stack.Navigator>
  );
};
