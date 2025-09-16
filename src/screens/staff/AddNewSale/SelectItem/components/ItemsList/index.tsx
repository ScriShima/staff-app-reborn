import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  makeSelectCardProducts,
  makeSelectTotalPrice,
  makeSelectTotalTax,
} from 'containers/AddedProductsList/selectors';
import { useDispatch, useSelector } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import {
  cleanUpAction as test1,
  deleteProductAction,
} from 'containers/AddedProductsList/actions';
import { translate } from 'i18n';
import messages from '../../../messages';
import IconComponent from 'components/IconComponent/IconComponent';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';
import { cleanUpAction as test2 } from 'screens/staff/AddNewSale/redux/actions';
import { cleanUpAction } from 'screens/staff/AddedProductsList/actions';

const stateSelector = createStructuredSelector({
  cardProducts: makeSelectCardProducts,
  totalPrice: makeSelectTotalPrice,
  totalTax: makeSelectTotalTax,
});

export const ItemsList = () => {
  const { cardProducts } = useSelector(stateSelector);
  const dispatch = useDispatch();
  const currency = useSelector(selectCurrency);
  const theme = useTheme();

  useEffect(() => {
    // dispatch(test1());
    // dispatch(test2());
    // dispatch(cleanUpAction());
  }, []);

  return (
    <>
      <View style={styles.sectionContainer}>
        <CustomText style={styles.title}>
          {translate(messages.items.scope, messages.items.options)}
        </CustomText>
      </View>
      {(cardProducts || []).map((product, index) => (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: theme.space.xxs,
            marginLeft: theme.space.s,
          }}>
          <View style={{ flexDirection: 'row', flex: 1, marginRight: 8 }}>
            <CustomText style={{ width: '95%', fontSize: 18 }}>
              {product.title}
            </CustomText>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {product.payment_type === 'installments' ? (
              <CustomText style={{ fontSize: 18 }}>
                {currency?.prefix}
                {parseFloat(product.first_installment).toFixed(2)}
                {currency?.suffix}
              </CustomText>
            ) : (
              <CustomText style={{ fontSize: 18 }}>
                {currency?.prefix}
                {parseFloat(product.price || '0').toFixed(2)}
                {currency?.suffix}

                {!!product?.tax_value && !!product?.price && (
                  <CustomText style={{ fontSize: 12 }}>
                    {` `}(
                    {parseFloat(
                      (product.price || '0') *
                        ((product.tax_value || '0') / 100),
                    ).toFixed(2)}{' '}
                    tax)
                  </CustomText>
                )}
              </CustomText>
            )}
            <TouchableOpacity
              onPress={() => dispatch(deleteProductAction(index))}>
              <IconComponent
                size={20}
                name="minus-circle"
                iconSet="MaterialCommunityIcons"
                style={[styles.plusCircle]}
              />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  plusCircle: {
    color: '#2A7FFF',
    marginLeft: 10,
    fontSize: 20,
    marginRight: '1%',
  },
  title: { fontWeight: 'bold', fontSize: 20 },
  sectionContainer: { marginVertical: 20 },
});

export default ItemsList;
