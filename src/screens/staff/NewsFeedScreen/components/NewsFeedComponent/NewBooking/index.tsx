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

const Component16: React.FC<ComponentProps> = ({
  item: {
    client_name: clientName,
    added_by_nickname: addedByNickname,
    date,
    date_added,
    time,
    duration,
    type,
    salon,
    title,
    status,
    worker,
    list = [],
    client_id,
    id,
  },
  item,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const styles = makeStyles();

  const theme = useTheme();

  const dateStartAppointment = moment(`${date} ${time}`, 'YYYY-MM-DD HH:mm:ss');
  const dateEndAppointment = moment(dateStartAppointment).add(
    duration,
    'minutes',
  );

  if (type === 'busy_time') return null;
  return (
    <>
      {/* {__DEV__ && <JSONTree hideRoot data={item} sortObjectKeys={true} />} */}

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
                    messages.newBooking.scope,
                    messages.newBooking.options,
                  )
            }`}
          </CustomText>
          <CustomText style={{ color: 'grey' }}>
            {moment(date_added).format('dddd, DD MMMM YYYY')}
          </CustomText>
          <CustomText>
            {addedByNickname ? addedByNickname : 'CLIENT'}{' '}
            <CustomText
              style={[{ color: theme.colors.text?.highlightedColor }, {}]}>
              {translate(messages.booked.scope, messages.booked.options)}{' '}
            </CustomText>
            {`${type} ${translate(
              messages.appAt.scope,
              messages.appAt.options,
            )} ${salon} ${translate(
              messages.with.scope,
              messages.with.options,
            )} ${worker}`}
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
          <View>
            <CustomText>
              {`${dateStartAppointment.format('dddd, DD MMMM YYYY')}`}
            </CustomText>
            <CustomText>
              {`${dateStartAppointment.format(
                'HH:mm',
              )} - ${dateEndAppointment.format('HH:mm')}`}
            </CustomText>
            <CustomText>
              {`${duration} ${translate(
                messages.mins.scope,
                messages.mins.options,
              )}`}
            </CustomText>
          </View>
          <TouchableOpacity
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
                ?.replace(/_/g, ' ')
                .replace('confirmation', '')
                .toUpperCase()}
            </CustomText>
          </TouchableOpacity>
        </View>
        <View style={{ padding: theme.space.s }}>
          <CustomText>{title}</CustomText>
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
export default Component16;
