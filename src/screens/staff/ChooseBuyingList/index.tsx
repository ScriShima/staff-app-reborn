import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

import { useNavigation, useRoute } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import { SCREENS } from 'navigators/constants';
import { useDispatch } from 'react-redux';
import { getProductCategoriesAction } from 'containers/ProductsList/slice/actions';
import { getServicesAction } from 'containers/ServicesList/slice/actions';
import useServicesListSlice from 'containers/ServicesList/slice';
import useProductsListSlice from 'containers/ProductsList/slice';

const ChooseBuyingList = () => {
  const route = useRoute();
  const selectedClient = route?.params?.selectedClient;
  console.log(selectedClient, 'SELECTEDCLIENT');
  useServicesListSlice();
  useProductsListSlice();

  const theme = useTheme();
  const styles = makeStyles();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProductCategoriesAction());
    dispatch(getServicesAction({}));
  }, []);

  const navigateToProducts = () => {
    navigation.navigate(SCREENS.SERVICES_LIST, {
      nextScreen: SCREENS.ADD_SALE,
      type: 'products',
      fromCharge: true,
      selectedClient: selectedClient || undefined,
    });
  };
  const navigateToServices = () => {
    navigation.navigate(SCREENS.SERVICES_LIST, {
      nextScreen: SCREENS.ADD_SALE,
      fromCharge: true,
      selectedClient: selectedClient || undefined,
    });
  };

  const navigateToVouchers = () => {};

  const navigateToPlans = () => {};

  return (
    <View style={styles.container}>
      <RoundButton
        saveButton
        style={styles.button}
        title="Products"
        onPress={navigateToProducts}></RoundButton>
      <RoundButton
        saveButton
        style={styles.button}
        title="Services"
        onPress={navigateToServices}></RoundButton>
      {/* <RoundButton title='Vouchers' onPress={navigateToVouchers}></RoundButton> */}
      {/* <RoundButton title='Plans' onPress={navigateToPlans}></RoundButton> */}
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    padding: 8,
    height: '100%',
    width: '100%',
    paddingHorizontal: theme.space.l,
  },
  button: {
    backgroundColor: theme.colors.primary,
    marginBottom: theme.space.s,
    padding: theme.space.s,
  },
}));

export default ChooseBuyingList;
