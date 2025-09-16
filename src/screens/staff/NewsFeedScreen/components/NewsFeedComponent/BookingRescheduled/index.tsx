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

function showDiff(field: any, from: any, to: any) {
  return (
    from !== to && (
      <>
        <CustomText style={[{ marginBottom: 5 }, {}]}>
          <CustomText>
            {translate(messages.fromStaff.scope, messages.fromStaff.options)}
          </CustomText>
          {from}
        </CustomText>

        <CustomText style={[{ marginBottom: 5 }, {}]}>
          <CustomText>
            {translate(messages.toStaff.scope, messages.toStaff.options)}
          </CustomText>
          {to}
        </CustomText>
      </>
    )
  );
}

const Component5: React.FC<ComponentProps> = ({
  item: {
    client_name: clientName,
    staff_nickname: staffNickname,
    staff_from_nickname: staffFromNickname,
    staff_to_nickname: staffToNickname,
    from_date: fromDate,
    to_date: toDate,
    from_time: fromTime,
    to_time: toTime,
    salon_from_name: salonFromName,
    salon_to_name: salonToName,
    date_added,
    duration = 30,
    type,
    title = 'Todo',
    status = 'booked',
    client_id,
    id,
  },
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const styles = makeStyles();

  const theme = useTheme();

  const dateStartAppointment = moment(
    `${fromDate} ${toTime}`,
    'YYYY-MM-DD HH:mm:ss',
  );
  const dateEndAppointment = moment(dateStartAppointment).add(
    duration,
    'minutes',
  );

  const dateAdded = moment(date_added, 'YYYY-MM-DD HH:mm:ss');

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
                    messages.bookingRescheduled.scope,
                    messages.bookingRescheduled.options,
                  )
            }`}
          </CustomText>
          <CustomText>
            {staffNickname}{' '}
            <CustomText
              style={[{ color: theme.colors.text?.highlightedColor }, {}]}>
              {translate(
                messages.rescheduled.scope,
                messages.rescheduled.options,
              )}{' '}
            </CustomText>
            {`${translate(
              messages.appAt.scope,
              messages.appAt.options,
            )} ${salonToName} ${translate(
              messages.with.scope,
              messages.with.options,
            )} ${staffToNickname}`}
          </CustomText>
          <CustomText>{dateAdded.format('dddd, DD MMMM HH:mm ')}</CustomText>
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
            onPress={() =>
              navigation.navigate(
                SCREENS.BOOKING_DETAILS as never,
                {
                  bookingId: id,
                } as never,
              )
            }>
            <CustomText
              style={{ color: theme.colors.textColor, textAlign: 'center' }}>
              {(status || '')
                .replace(/_/g, ' ')
                .replace('confirmation', '')
                .toUpperCase()}
            </CustomText>
          </TouchableOpacity>
        </View>
        <View style={{ padding: theme.space.s }}>
          <CustomText>{title}</CustomText>
          {showDiff('Staff', staffFromNickname, staffToNickname)}

          {showDiff('Date', fromDate, toDate)}

          {showDiff('Time', fromTime, toTime)}

          {showDiff('Salon', salonFromName, salonToName)}
        </View>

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
export default Component5;
