import React, { useEffect, useState } from 'react';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';
import { createStructuredSelector } from 'reselect';
import { useDispatch, useSelector } from 'react-redux';
import reducer from './reducer';
import saga from './saga';
import { cleanUpAction, deleteProductAction } from './actions';
import Styles from './styles';
import {
  makeSelectCardProducts,
  makeSelectTotalPrice,
  makeSelectTotalTax,
} from './selectors';
import AsyncStorage from '@react-native-async-storage/async-storage';

import messages from './messages';
import IconComponent from 'components/IconComponent/IconComponent';
import { TouchableOpacity, View } from 'react-native';
import { FormattedMessage } from 'components/FormattedMessage';
import { Text } from 'react-native';

const stateSelector = createStructuredSelector({
  cardProducts: makeSelectCardProducts,
  totalPrice: makeSelectTotalPrice,
  totalTax: makeSelectTotalTax,
});

const key = 'addedProductsList';

export const AddedProductsList = (props) => {
  const { onPress, hideContent } = props;

  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });

  const [currencyPrefix, setCurrencyPrefix] = useState('');

  useEffect(() => {
    getCurrencyPrefix();
    return () => {
      dispatch(cleanUpAction());
    };
  }, []);

  const getCurrencyPrefix = async () => {
    setCurrencyPrefix(await AsyncStorage.getItem('@currency_prefix'));
  };

  /* eslint-disable no-unused-vars */
  const { cardProducts, totalPrice, totalTax } = useSelector(stateSelector);
  const dispatch = useDispatch();
  /* eslint-enable no-unused-vars */

  if (hideContent) return null;

  return (
    <>
      <TouchableOpacity onPress={onPress}>
        <View>
          <FormattedMessage
            style={{ color: 'deepskyblue', fontSize: 18 }}
            {...messages.addProduct}
          />
        </View>
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <IconComponent
            name="pluscircleo"
            iconSet="AntDesign"
            color="deepskyblue"
            size={20}
          />
        </View>
      </TouchableOpacity>
      <View
        style={[
          {
            marginHorizontal: 16,
            marginTop: 8,
          },
        ]}>
        {cardProducts.map((product, index) => (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 4,
              paddingVertical: 8,
            }}>
            <View style={{ flexDirection: 'row', flex: 1, marginView: 8 }}>
              <Text numberOfLines={1}>{product.title}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text>
                {currencyPrefix}
                {parseFloat(product.price || '0').toFixed(2)}
                <Text style={{ fontSize: 12 }}>
                  {` `}(
                  {parseFloat(
                    (product.price || '0') * ((product.tax_value || '0') / 100),
                  ).toFixed(2)}{' '}
                  tax)
                </Text>
              </Text>
              <TouchableOpacity
                onPress={() => dispatch(deleteProductAction(index))}>
                <IconComponent
                  name="minus-circle"
                  size={20}
                  iconSet="MaterialCommunityIcons"
                  style={[
                    Styles.plusCircle,
                    { paddingView: 8, paddingLeft: 8 },
                  ]}
                />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        {!!(+totalPrice + +totalTax) && (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 25,
            }}>
            <FormattedMessage
              style={{ fontWeight: 'bold' }}
              {...messages.total}
            />
            <Text>
              {currencyPrefix}
              {(+totalPrice + +totalTax).toFixed(2)}
            </Text>
          </View>
        )}
      </View>
    </>
  );
};

export default AddedProductsList;
