import { View, Text, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/staff/Appointment/messages';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import {
  selectProducts,
  selectServices,
} from 'containers/CurrentBooking/slice/selectors';
import {
  IBookingProduct,
  IBookingService,
} from 'containers/currentBooking/slice/types';
import CustomText from 'components/CustomText';
import {
  deleteSelectedProductAction,
  deleteSelectedServiceAction,
} from 'containers/CurrentBooking/slice/actions';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import IconComponent from 'components/IconComponent/IconComponent';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { getProductsAction } from 'containers/ProductsList/slice/actions';
import { getServicesAction } from 'containers/ServicesList/slice/actions';

const ProductsChargePicker: React.FC<
  IServiceChargePickerComponentProps
> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();

  const currency = useSelector(selectCurrency);
  const products = useSelector(selectProducts);
  const navigation = useNavigation();

  const navigateToProducts = () => {
    navigation.navigate(SCREENS.SERVICES_LIST, { type: 'products' });
  };

  return (
    <View>
      <FormattedMessage
        options={messages.products.options}
        scope={messages.products.scope}
        style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
      />
      {products.length !== 0 && (
        <>
          {products.map((product: IBookingProduct, index: number) => {
            return (
              <View
                key={`${product.id}-${index}`}
                style={{
                  paddingHorizontal: theme.space.m,
                  paddingVertical: theme.space.xxs,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <CustomText
                  style={{
                    flex: 1,
                  }}>{`${product.product_category} | ${product.title}`}</CustomText>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <CustomText>{`${currency?.prefix}${parseInt(product.price)}${
                    currency?.suffix
                  }`}</CustomText>
                  <TouchableOpacity
                    style={{ paddingHorizontal: theme.space.s }}
                    onPress={() => {
                      dispatch(deleteSelectedProductAction(index));
                    }}>
                    <FontAwesome
                      name={'minus-circle'}
                      size={25}
                      style={{ color: 'red' }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </>
      )}
      <TouchableOpacity
        onPress={navigateToProducts}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomColor: 'grey',
          borderBottomWidth: 1,
          padding: 10,
        }}>
        <>
          {products.length === 0 ? (
            <FormattedMessage
              options={messages.addProduct.options}
              scope={messages.addProduct.scope}
              style={{}}
            />
          ) : (
            <FormattedMessage
              options={messages.addAnotherProduct.options}
              scope={messages.addAnotherProduct.scope}
              style={{}}
            />
          )}
          <AntDesign size={25} color={'black'} name={'pluscircleo'}></AntDesign>
        </>
      </TouchableOpacity>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({}));

export default ProductsChargePicker;
export interface IServiceChargePickerComponentProps {
  client?: any;
}
