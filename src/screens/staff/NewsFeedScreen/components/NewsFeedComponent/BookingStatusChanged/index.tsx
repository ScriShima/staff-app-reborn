import React from 'react';
import { Alert, View, TouchableOpacity } from 'react-native';
import moment from 'moment';
import { translate } from 'i18n';
import messages from '../messages';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import statusColors, { ColorTypes } from 'theme/statusColors';
import commonMessages from '../../../messages';
import JSONTree from 'react-native-json-tree';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { getClientAction } from 'containers/CurrentClient/slice/actions';
import { useDispatch } from 'react-redux';
import CustomText from 'components/CustomText';

const Component6: React.FC<ComponentProps> = ({
  item,
  item: {
    client_name: clientName,
    staff_nickname: addedByNickname,
    date_added: date,
    duration = 30,
    type,
    status,
    list = [],
    client_id,
    location_name,
    booking_staff_nickname,
    id,
  },
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const styles = makeStyles();

  const theme = useTheme();
  const dateStartAppointment = moment(`${date}`, 'YYYY-MM-DD HH:mm:ss');
  const dateEndAppointment = moment(dateStartAppointment).add(
    duration,
    'minutes',
  );
  return (
    <>
      {/* <JSONTree hideRoot data={item} /> */}

      <View style={styles.container}>
        <View style={{ padding: theme.space.s }}>
          <CustomText
            style={[
              {
                color: theme.colors.primary,
              },
            ]}>
            {`${
              clientName
                ? clientName
                : translate(
                    messages.bookingStatus.scope,
                    messages.bookingStatus.options,
                  )
            }`}
          </CustomText>
        </View>
        <View style={{ padding: theme.space.s }}>
          <CustomText>
            {addedByNickname}{' '}
            <CustomText style={{ color: theme.colors.text?.highlightedColor }}>
              {' '}
              {translate(
                messages.changedStatus.scope,
                messages.changedStatus.options,
              )}{' '}
            </CustomText>
            {`${type} ${translate(
              messages.appAt.scope,
              messages.appAt.options,
            )} ${location_name} ${translate(
              messages.with.scope,
              messages.with.options,
            )} ${booking_staff_nickname}`}
          </CustomText>
          <CustomText>
            {dateStartAppointment.format('dddd, DD MMMM')}
          </CustomText>
        </View>
        <View style={{ height: 0.5, backgroundColor: '#00000070' }}></View>
        <View
          style={{
            padding: theme.space.s,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{}}>
            <CustomText>{`${dateStartAppointment.format(
              'HH:mm',
            )} - ${dateEndAppointment.format('HH:mm')}`}</CustomText>
            <CustomText>{`${duration} ${translate(
              messages.mins.scope,
              messages.mins.options,
            )}`}</CustomText>
          </View>
          <TouchableOpacity
            disabled
            style={{
              backgroundColor: statusColors[status as ColorTypes],
              padding: theme.space.xs,
              minWidth: 80,
              borderRadius: theme.space.xxs,
            }}
            onPress={() => {
              navigation.navigate(
                SCREENS.BOOKING_DETAILS as never,
                {
                  bookingId: id,
                } as never,
              );
            }}>
            <CustomText
              style={{ color: theme.colors.textColor, textAlign: 'center' }}>
              {status
                .replace(/_/g, ' ')
                .replace('confirmation', '')
                .toUpperCase()}
            </CustomText>
          </TouchableOpacity>
        </View>
        {list.length > 1 &&
          list.map(({ title, duration, id }: any, index: number) => (
            <View key={`${id}`} style={{ padding: theme.space.s }}>
              <CustomText>{`${title} (${duration} min)`}</CustomText>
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
              ]}>
              {translate(
                commonMessages.viewClientProfile.scope,
                commonMessages.viewClientProfile.options,
              )}
            </CustomText>
          </TouchableOpacity>
        )}
      </View>
    </>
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

export interface ComponentProps {
  item: any;
  booking?: any;
}
export default Component6;
