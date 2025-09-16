import useTheme from 'hooks/useTheme';
import { translate } from 'i18n';
import moment from 'moment';
import React from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import messages from '../messages';
import commonMessages from '../../../messages';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { getClientAction } from 'containers/CurrentClient/slice/actions';
import CustomText from 'components/CustomText';

const Component13: React.FC<IComponentProps> = ({
  item: {
    id,
    client_name: clientName,
    value,
    paid,
    make_date,
    salon_name: salonName,
    list = [],
    client_id,
  },
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const styles = makeStyles();

  const theme = useTheme();

  const currency = useSelector(selectCurrency);
  const makeDate = moment(make_date, 'YYYY-MM-DD HH:mm:ss');
  const formattedValue = parseFloat(value).toFixed(2);

  return (
    <View style={styles.container}>
      <View style={{ padding: theme.space.s }}>
        <View>
          <CustomText style={[{ color: theme.colors.primary }, {}]}>
            {`${
              clientName
                ? clientName
                : translate(messages.newBill.scope, messages.newBill.options)
            } `}
          </CustomText>
        </View>
      </View>

      <View style={{ padding: theme.space.s }}>
        <View>
          <CustomText>
            <CustomText
              style={[{ color: theme.colors.text?.highlightedColor }, {}]}>
              {`${translate(
                messages.issue.scope,
                messages.issue.options,
              )}${id}`}
            </CustomText>
            {`  ${currency?.prefix}${formattedValue}`}
          </CustomText>

          <CustomText style={{ color: 'grey' }}>
            {makeDate.format('dddd, DD MMMM HH:mm ')}
          </CustomText>
        </View>
      </View>
      <View style={{ height: 0.5, backgroundColor: '#00000070' }}></View>

      <View style={{ padding: theme.space.s }}>
        <View>
          <CustomText>
            <CustomText>
              {translate(messages.payment.scope, messages.payment.options)}
            </CustomText>
            {paid}
          </CustomText>

          <CustomText>
            <CustomText>
              {translate(messages.location.scope, messages.location.options)}
            </CustomText>
            {salonName}
          </CustomText>

          <CustomText>
            <CustomText>
              {translate(messages.paid.scope, messages.paid.options)}
            </CustomText>
            {`${currency?.prefix}${formattedValue}`}
          </CustomText>
        </View>
      </View>
      <View style={{ height: 0.5, backgroundColor: '#00000070' }}></View>

      {list.map(({ id, item, price }: any, index: number) => (
        <View key={`${id}${item}${price}`}>
          <View key={`${id}${item}${price}`} style={{ padding: theme.space.s }}>
            <CustomText>{`${item}: ${currency?.prefix}${parseFloat(
              price,
            ).toFixed(2)}`}</CustomText>
          </View>
          <View style={{ height: 0.5, backgroundColor: '#00000070' }}></View>
        </View>
      ))}

      {clientName && (
        <TouchableOpacity
          onPress={() => {
            dispatch(getClientAction({ id: client_id }));

            navigation.navigate(
              SCREENS.CLIENT_DETAILS as never,
              {
                clientId: client_id,
              } as never,
            );
          }}>
          <CustomText
            style={[
              { color: 'deepskyblue', marginLeft: '5%', marginVertical: 10 },
              {},
            ]}>
            {translate(
              commonMessages.viewClientProfile.scope,
              commonMessages.viewClientProfile.options,
            )}
          </CustomText>
        </TouchableOpacity>
      )}
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    marginVertical: theme.space.xs,
    marginHorizontal: theme.space.xxs,
    borderRadius: theme.space.xxs,
    ...theme.defaultShadow,
  },
}));
export interface IComponentProps {
  item: any;
}
export default Component13;
