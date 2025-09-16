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
import messages from './messages';
import IconComponent from 'components/IconComponent/IconComponent';
import FloatingButtonAction from 'components/FloatingButtonAction';

const InventoryScreen: React.FC<IInventoryScreenProps> = (props) => {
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

  const actions: IActionProps[] = [
    {
      render: () => (
        <FloatingButtonAction
          key={'NewProducts'}
          icon={
            <IconComponent
              color="#ffffff"
              iconSet="Feather"
              name={'check-circle'}
              size={25}
            />
          }
          messages={messages.NewProducts}
        />
      ),
      name: 'NewProducts',
    },
  ];
  return (
    <>
      <ProductsListContainer
        fromInventory={true}
        onProductSelected={(item) => {
          // navigation.navigate(SCREENS.INVENTORY_PRODUCT_ADD_EDIT, {
          //   id: item.id,
          //   onChange: handleOnRefresh,
          //   item,
          // });
        }}
      />
      <FloatingAction
        iconWidth={25}
        iconHeight={25}
        showBackground
        distanceToEdge={{ vertical: 100, horizontal: 15 }}
        color={theme.colors.primary}
        actions={actions}
        actionsPaddingTopBottom={theme.space.xxxs}
        onPressItem={(name) => {
          navigation.navigate(SCREENS.INVENTORY_PRODUCT_ADD_EDIT, {
            onChange: handleOnRefresh,
          });
        }}
      />
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}>
        <RoundButton
          saveButton
          title="Edit products"
          style={{
            width: 160,
            backgroundColor: theme.colors.primary,
            padding: theme.space.s,
            marginHorizontal: theme.space.s,
            marginTop: theme.space.xxs,
            marginBottom: theme.space.m,
          }}
          onPress={() => navigation.navigate(SCREENS.EDIT_PRODUCT_SCREEN, {})}
        />

        <RoundButton
          saveButton
          title="Add to cart"
          style={{
            width: 160,
            backgroundColor: theme.colors.primary,
            padding: theme.space.s,
            marginHorizontal: theme.space.s,
            marginTop: theme.space.xxs,
            marginBottom: theme.space.m,
          }}
          onPress={() =>
            navigation.navigate(SCREENS.SERVICES_LIST, {
              nextScreen: SCREENS.CHARGE,
              type: 'products',
            })
          }
        />
      </View>
    </>
  );
};
export interface IInventoryScreenProps {}
export default InventoryScreen;
