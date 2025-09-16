import React from 'react';
import { TouchableOpacity, ActivityIndicator } from 'react-native';

import { View, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import PaymentTypes from 'containers/PaymentTypes';
import {
  makeSelectPaymentMethods,
  makeSelectLoading,
} from 'containers/PaymentTypes/selectors';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';

const stateSelector = createStructuredSelector({
  paymentMethods: makeSelectPaymentMethods,
  loading: makeSelectLoading,
});

const { width: WIDTH } = Dimensions.get('window');

const PaymentTypesAdapter = ({
  onPressMethod,
  selectedMethode,
  handlePaySense,
}) => {
  const theme = useTheme();
  const { paymentMethods, loading } = useSelector(stateSelector);

  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
      }}>
      {loading ? (
        <ActivityIndicator></ActivityIndicator>
      ) : (
        paymentMethods.map((paymentMethod) => (
          <TouchableOpacity
            key={`${paymentMethod?.name}${paymentMethod?.id}`}
            onPress={() => {
              if (paymentMethod?.name === 'cs card') {
                handlePaySense();
              } else {
                onPressMethod(paymentMethod);
              }
            }}
            style={[
              {
                width: WIDTH * 0.47,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 20,
                marginVertical: 4,
                backgroundColor:
                  selectedMethode === paymentMethod?.name.toLocaleLowerCase()
                    ? 'deepskyblue'
                    : theme.colors.primary,
              },
            ]}>
            <CustomText
              numberOfLines={1}
              style={[{ fontSize: 16, color: '#fff' }]}>
              {paymentMethod?.name?.toLocaleUpperCase().replace(/_/g, ' ')}
            </CustomText>
          </TouchableOpacity>
        ))
      )}
      <PaymentTypes withoutUI={true} />
    </View>
  );
};

export { PaymentTypesAdapter };
