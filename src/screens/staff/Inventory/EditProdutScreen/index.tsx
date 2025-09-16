import React from 'react';
import { Text, View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import ProductsListContainer from 'containers/ProductsList';
import useTheme from 'hooks/useTheme';
import { RoundButton } from 'components/RoundButton';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { getProductCategoriesAction } from 'containers/ProductsList/slice/actions';
import { SCREENS } from 'navigators/constants';
import { FloatingAction, IActionProps } from 'react-native-floating-action';
import IconComponent from 'components/IconComponent/IconComponent';
import FloatingButtonAction from 'components/FloatingButtonAction';

const EditProductScreen: React.FC<IInventoryScreenProps> = (props) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  function handleOnRefresh() {
    dispatch(getProductCategoriesAction());
  }

  useFocusEffect(
    React.useCallback(() => {
      handleOnRefresh();
    }, []),
  );
  return (
    <>
      <ProductsListContainer
        fromInventory={false}
        onProductSelected={(item) => {
          navigation.navigate(SCREENS.INVENTORY_PRODUCT_ADD_EDIT, {
            id: item.id,
            onChange: handleOnRefresh,
            item,
            type: 'edit',
          });
        }}
      />
    </>
  );
};
export interface IInventoryScreenProps {}
export default EditProductScreen;
