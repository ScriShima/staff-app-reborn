import React, { useState } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import Styles from './Style';
import moment from 'moment';
import { translate } from 'i18n';
import messages from './messages';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { RoundButton } from 'components/RoundButton';
import { request } from 'utils';
import { useSelector } from 'react-redux';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { SCREENS } from 'navigators/constants';
import Separator from 'components/Separator';
import CustomText from 'components/CustomText';

const SetupWalletList = ({
  route,
}: {
  route: { params: { client_id: string } };
}) => {
  const { client_id } = route.params || {};

  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const currency = useSelector(selectCurrency);
  const [balance, setBalance] = useState('0');
  const theme = useTheme();
  const navigation = useNavigation();
  console.log(client_id);

  const getData = async () => {
    try {
      const {
        data: { data },
      } = await request.runAction('get_staff_client_activity', {
        id: client_id,
        limit: 100,
      });

      const activities = data?.filter((item: { type: string }) => {
        return item.type === 'balance_add' || item.type === 'balance_use';
      });
      const resultBalance = await request.runAction(
        'get_staff_clientAccountBalance',
        {
          client_id: client_id,
        },
      );
      setHistory(activities);
      setBalance(resultBalance.data.data.balance || 0);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      setIsLoading(true);
      getData();
    }, []),
  );

  const handleEdit = () => {
    navigation.navigate(SCREENS.WALLET_LIST_EDIT, { client_id, balance });
  };

  const computeType = (type: string) => {
    if (type === 'balance_use') {
      return translate(messages.withdrawal.scope, messages.withdrawal.options);
    } else if (type === 'balance_add') {
      return translate(messages.deposit.scope, messages.deposit.options);
    } else {
      return translate(messages.other.scope, messages.other.options);
    }
  };

  const computeColor = (type: string) => {
    if (type === 'balance_use') {
      return theme.colors.info;
    } else if (type === 'balance_add') {
      return theme.colors.success;
    } else {
      return theme.colors.primary;
    }
  };

  const formatNumber = (num: string) => {
    return num?.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
  };

  if (isLoading)
    return (
      <ActivityIndicator style={{ padding: theme.space.s }} size={'large'} />
    );

  return (
    <>
      <FlatList
        data={history}
        keyExtractor={({ data }) => data.id}
        ListHeaderComponent={
          <View>
            <View
              style={{
                flexDirection: 'row',
                backgroundColor: theme.colors.background,
                padding: 10,
                alignItems: 'center',
              }}>
              <View>
                <CustomText style={{ width: '100%' }}>
                  {translate(messages.Amount.scope, messages.Amount.options)}{' '}
                  {currency?.prefix}
                  {formatNumber(balance)}
                </CustomText>
              </View>
            </View>

            {(!history || history.length === 0) && (
              <CustomText style={{ margin: 20 }}>
                {translate(
                  messages.noBalance.scope,
                  messages.noBalance.options,
                )}
              </CustomText>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <View>
            <View style={Styles.bookingDetails}>
              <CustomText style={{ color: computeColor(item.type) }}>
                {computeType(item.type)}
              </CustomText>

              <CustomText style={Styles.spacing}>
                {moment(item.data.date_added).format('lll')}
              </CustomText>

              <CustomText style={{ width: '95%' }}>
                {translate(messages.Amount.scope, messages.Amount.options)}{' '}
                {currency?.prefix}
                {item.data.value}
              </CustomText>

              <CustomText style={Styles.spacing}>
                {translate(messages.with.scope, messages.with.options)}{' '}
                {item.data.employee_name}{' '}
                {translate(messages.from.scope, messages.from.options)}{' '}
                {item.data.salon_name}
              </CustomText>
              <CustomText style={Styles.spacing}>{item.data.notes}</CustomText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View style={Styles.dayWithMonth}>
                <CustomText style={Styles.smallCenteredText}>
                  {translate(messages.before.scope, messages.before.options)}
                </CustomText>
                <CustomText style={Styles.bigCenteredBoldText}>
                  {currency?.prefix}
                  {item.data.balance_before}
                </CustomText>
              </View>
              <View style={Styles.dayWithMonth}>
                <CustomText style={Styles.smallCenteredText}>
                  {translate(messages.after.scope, messages.after.options)}
                </CustomText>
                <CustomText style={Styles.bigCenteredBoldText}>
                  {currency?.prefix}
                  {item.data.balance_after}
                </CustomText>
              </View>
            </View>
            <View style={{ paddingVertical: theme.space.s }}>
              <Separator />
            </View>
          </View>
        )}
      />

      <RoundButton
        saveButton
        style={{
          backgroundColor: theme.colors.primary,
          padding: theme.space.s,
          marginHorizontal: theme.space.s,
          marginVertical: theme.space.xxs,
        }}
        title={translate(messages.edit.scope, messages.edit.options)}
        onPress={() => handleEdit()}
      />
    </>
  );
};

export default SetupWalletList;
