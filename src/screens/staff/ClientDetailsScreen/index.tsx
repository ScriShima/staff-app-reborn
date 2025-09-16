import React from 'react';
import { View, ActivityIndicator } from 'react-native';

import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectClient,
  selectLoading,
} from 'containers/CurrentClient/slice/selectors';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import ClientContactCard from './components/ClientContactCard';
import { CustomTabNavigator } from 'navigators/CustomTabNavigator';
import { SCREENS } from 'navigators/constants';

const ClientDetailsScreen: React.FC<IClientDetailsScreenProps> = ({}) => {
  // useCurrentClientSlice();
  const styles = makeStyle();
  const theme = useTheme();
  const dispatch = useDispatch();
  const client = useSelector(selectClient);
  const loading = useSelector(selectLoading);

  return (
    <>
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        {loading.client ? (
          <ActivityIndicator size="large" color={theme.colors.primary} />
        ) : (
          <>
            <ClientContactCard />
          </>
        )}
      </View>

      {/* <CustomTabNavigator screenName={SCREENS.CONTACTS} /> */}
    </>
  );
};

const makeStyle = makeStyleSheet((theme) => ({}));

export interface IClientDetailsScreenProps {}
export default ClientDetailsScreen;
