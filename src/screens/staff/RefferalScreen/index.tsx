import React from 'react';
import SMS from './SMS';
import Email from './Email';
import { translate } from 'i18n';
import messages from './messages';
import useTheme from 'hooks/useTheme';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

const RefferalScreen: React.FC<IRefferalScreenProps> = () => {
  const theme = useTheme();

  return (
    <>
      <Tab.Navigator
        sceneContainerStyle={{
          backgroundColor: theme.colors.background,
        }}
        screenOptions={{
          tabBarLabelStyle: {
            fontSize: theme.fontSizes.xsmall,
          },

          tabBarContentContainerStyle: {
            backgroundColor: theme.colors.background,
          },
          tabBarStyle: { backgroundColor: theme.colors.primary },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.secondary,
          tabBarIndicatorStyle: {
            backgroundColor: theme.colors.background,
            height: 2,
          },
        }}>
        <Tab.Screen
          key={'key'}
          name={translate(messages.sms.scope, messages.sms.options)}
          component={SMS}
        />
        <Tab.Screen
          key={'key'}
          name={translate(messages.email.scope, messages.email.options)}
          component={Email}
        />
      </Tab.Navigator>
    </>
  );
};
export interface IRefferalScreenProps {}

export default RefferalScreen;
