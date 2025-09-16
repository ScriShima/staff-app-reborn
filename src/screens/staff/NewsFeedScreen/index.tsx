import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import useTheme from 'hooks/useTheme';
import { CustomTabNavigator } from 'navigators/CustomTabNavigator';
import { SCREENS } from 'navigators/constants';

import NewsFeedContainer from 'containers/NewsFeed';
import NewsFeedTab from './components/NewsFeedTab';
import { FILTERS } from './constants';
import useCurrentClientSlice from 'containers/CurrentClient/slice';
import { useRoute } from '@react-navigation/native';

const Tab = createMaterialTopTabNavigator();

const NewsFeedScreen: React.FC<INewsFeedScreenProps> = (props) => {
  const route = useRoute();
  const initialRouteName = route.params?.initialRouteName || 'All';
  console.log(initialRouteName, '---------------------------------------');
  useCurrentClientSlice();
  const theme = useTheme();

  return (
    <>
      <NewsFeedContainer />
      <Tab.Navigator
        initialRouteName={initialRouteName}
        sceneContainerStyle={{
          backgroundColor: theme.colors.background,
        }}
        screenOptions={{
          tabBarItemStyle: { width: 130, height: 80 },
          tabBarLabelStyle: { fontSize: theme.fontSizes.xsmall },
          tabBarStyle: {
            backgroundColor: theme.colors.background,
          },
          tabBarContentContainerStyle: {
            backgroundColor: theme.colors.background,
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.secondary,
          tabBarScrollEnabled: true,
          lazy: true,
          lazyPreloadDistance: 1,
          lazyPlaceholder: () => <></>,
        }}>
        {FILTERS.map((filter, index) => (
          <Tab.Screen
            key={filter.name + '_' + index}
            name={filter.name}
            component={NewsFeedTab}
          />
        ))}
      </Tab.Navigator>
      <CustomTabNavigator screenName={SCREENS.NEWS_FEED} />
    </>
  );
};
export interface INewsFeedScreenProps {}
export default NewsFeedScreen;
