import { View } from 'react-native';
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
import { FormattedMessage } from 'components/FormattedMessage';
import IconComponent from 'components/IconComponent/IconComponent';
import { TouchableOpacity } from 'react-native';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import CustomText from 'components/CustomText';

const key = 'addedProductsList';

export const AddedProductsList = () => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });

  return <></>;
};

export default AddedProductsList;
