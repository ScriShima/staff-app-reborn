import { FormattedMessage } from 'components/FormattedMessage';
import { format } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { StyleProp } from 'react-native';
import { View } from 'react-native';
import messages from '../../messages';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useSelector } from 'react-redux';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { Modal } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { translate } from 'i18n';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { request } from 'utils';
import moment from 'moment';
import { SCREENS } from 'navigators/constants';
import { ActionButton } from 'components/ActionButton';
import CustomText from 'components/CustomText';
import { RoundButton } from 'components/RoundButton';
import Separator from 'components/Separator';

const BookingDetailsComponent: React.FC<IBookingDetailsComponentProps> = ({
  title,
  time,
  duration,
  staffNickName,
  price,
  appointmentId,
  items,
}) => {
  const currency = useSelector(selectCurrency);
  const styles = makeStyles();
  const theme = useTheme();
  const navigation = useNavigation();

  const [showReminder, setShowReminder] = useState(false);
  const [reminderSent, setReminderSent] = useState(false);
  const [reminderMsg, setReminderMsg] = useState('');
  const [clientId, setClientId] = useState('');

  useEffect(() => {
    async function start() {
      const {
        data: { data },
      } = await request.runAction('get_appointment', {
        appointment_id: appointmentId,
      });

      setClientId(data[0].client_id);

      setReminderMsg(
        translate(messages.reminderBody.scope, messages.reminderBody.options) +
          moment(data[0].date).format('dddd, DD MMMM') +
          translate(
            messages.reminderBody2.scope,
            messages.reminderBody2.options,
          ) +
          data[0].time.slice(0, 5) +
          translate(
            messages.reminderBody3.scope,
            messages.reminderBody3.options,
          ) +
          data[0].staff_nickname +
          '.',
      );
    }
    start();
  }, []);

  const sendReminder = async () => {
    setReminderSent(true);
    setShowReminder(false);
    await request.runAction('send_sms_notification', {
      client_ID: clientId,
      message: reminderMsg,
    });
    Toast.show({
      text1: translate(messages.msgSent.scope, messages.msgSent.options),
      visibilityTime: 5000,
    });
  };

  return (
    <View style={[styles.container]}>
      <FormattedMessage
        {...messages.appointmentDetails}
        style={styles.headerText}
      />
      <View style={styles.detailsContainer}>
        <View style={{ flex: 1 }}>
          <CustomText style={styles.text}>Time: {time.slice(0, 5)}</CustomText>
          {items.map((item: any) => (
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
              }}>
              <View style={{ width: '70%' }}>
                <CustomText style={styles.text}>{item.title} </CustomText>
                <CustomText
                  style={
                    styles.duration
                  }>{`${item.duration} min with ${staffNickName}`}</CustomText>
              </View>
              <CustomText style={styles.text}>
                {currency?.prefix}
                {Number(item.price).toFixed(2)} {currency?.suffix}
              </CustomText>
            </View>
          ))}
        </View>
        {/* <View>
          <CustomText>
            {currency?.prefix}
            {price}
            {currency?.suffix}
          </CustomText>
        </View> */}
      </View>
      <RoundButton
        saveButton
        title={
          reminderSent
            ? translate(messages.remSent.scope, messages.remSent.options)
            : translate(messages.sendRem.scope, messages.sendRem.options)
        }
        style={{
          borderRadius: 4,
          marginVertical: 10,
          padding: theme.space.xs,
          marginHorizontal: theme.space.s,
          backgroundColor: reminderSent ? 'lightgray' : theme.colors.primary,
        }}
        disabled={reminderSent}
        onPress={() => setShowReminder(true)}
      />
      <Modal
        animationType="slide"
        transparent={true}
        visible={showReminder}
        onRequestClose={() => setShowReminder(false)}>
        <TouchableOpacity
          style={styles.centeredView}
          activeOpacity={1}
          onPressOut={() => {
            setShowReminder(false);
          }}>
          <View style={styles.modalView}>
            <CustomText style={styles.modalText}>{reminderMsg}</CustomText>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: theme.colors.primary },
                ]}
                onPress={() => {
                  setShowReminder(false);
                  // @ts-ignore
                  navigation.navigate(SCREENS.EDIT_REMINDER_MESSAGE, {
                    message: reminderMsg,
                    client_ID: clientId,
                  });
                }}>
                <CustomText style={styles.textStyle}>Edit</CustomText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: theme.colors.primary },
                ]}
                onPress={sendReminder}>
                <CustomText style={styles.textStyle}>Send</CustomText>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.s,
  },
  detailsContainer: {
    // flex: 1,
    flexDirection: 'row',
    paddingHorizontal: theme.space.m,
  },
  headerText: { fontSize: theme.fontSizes.h4.lg, paddingBottom: theme.space.m },
  text: { fontSize: theme.fontSizes.medium },
  duration: { fontSize: theme.fontSizes.small, color: 'grey' },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: theme.colors.background,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginHorizontal: 10,
    width: 100,
  },
  textStyle: {
    color: theme.colors.background,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
}));

export interface IBookingDetailsComponentProps {
  title: string;
  time: string;
  duration: string;
  staffNickName: string;
  price: number;
  appointmentId: string;
  items: any;
}
export default BookingDetailsComponent;
