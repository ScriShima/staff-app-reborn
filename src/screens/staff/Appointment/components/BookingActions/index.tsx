import React, { useState } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import messages from '../../messages';
import { FormattedMessage } from 'components/FormattedMessage';
import {
  selectServices,
  selectCourses,
  selectBookingType,
  selectDuration,
  selectTotal,
  selectClient,
  selectDate,
  selectStaff,
  selectNotes,
  selectId,
  selectLoading,
  selectInsideBusyIntervals,
  selectStatus,
  selectCurrentBooking,
} from 'containers/CurrentBooking/slice/selectors';
import {
  createAppointmentAction,
  setAlreadyBookedIntervalModalVisibleAction,
  updateAppointmentAction,
} from 'containers/CurrentBooking/slice/actions';
import { format } from 'date-fns';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { useNavigation } from '@react-navigation/native';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { translate } from 'i18n';
import CustomText from 'components/CustomText';
import { RoundButton } from 'components/RoundButton';

const BookingActionsComponent: React.FC<IBookingActionsComponentProps> = ({
  actionType,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const styles = makeStyles();

  const user = useSelector(selectUser);
  const currentBooking = useSelector(selectCurrentBooking);

  const appType = useSelector(selectBookingType);
  const status = useSelector(selectStatus);
  const servicesList = useSelector(selectServices);
  const courses = useSelector(selectCourses);
  const duration = useSelector(selectDuration);
  const price = useSelector(selectTotal);
  const client = useSelector(selectClient);
  const date = useSelector(selectDate);
  const staff = useSelector(selectStaff);
  const notes = useSelector(selectNotes);
  const bookingId = useSelector(selectId);
  const loading = useSelector(selectLoading);
  let allItems: Array<any> = [];
  // console.log(price, 'PRICE FROM SELECTOR');

  // console.log(courses);

  // console.log(currentBooking.title, 'CURRENT BOOKING');
  // console.log(appType, 'APP TYPE');

  const currency = useSelector(selectCurrency);
  const insideBusyIntervals = useSelector(selectInsideBusyIntervals);
  const buildItems = () => {
    if (appType === 'service') {
      servicesList.map((service) => {
        allItems.push({ item_id: service?.id, price: service?.price });
      });
      return allItems;
    } else if (appType === 'course') {
      courses.map((course) => {
        allItems.push({ item_id: course.client_course_sid });
      });
      return allItems;
    }

    return '';
  };
  const createOrUpdateBooking = () => {
    if (
      !client ||
      !staff ||
      (appType == 'service' && servicesList.length == 0) ||
      (appType == 'course' && courses.length == 0)
    ) {
      dispatch(
        showAlertAction({
          title: translate(
            messages.missingInput.scope,
            messages.missingInput.options,
          ),
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
      return;
    }
    if (insideBusyIntervals.isBusyInterval) {
      return dispatch(setAlreadyBookedIntervalModalVisibleAction(true));
    }

    const bookingPayload: any = {
      title: currentBooking.title,
      client: client.id,
      date: format(date, 'yyyy-MM-dd'),
      time: format(date, 'HH:mm'),
      duration: duration.value,
      items: buildItems(),
      staff: staff.id,
      status: status,
      type: appType,
      salon_id: user.reference_data.salon,
      notes: notes,
    };
    console.log(bookingPayload, 'BOOKING PAYLOAD');
    if (actionType == 'update') {
      bookingPayload.appointment_id = bookingId;
    }
    switch (actionType) {
      case 'add':
        dispatch(createAppointmentAction(bookingPayload));
        break;
      case 'update':
        dispatch(updateAppointmentAction(bookingPayload));
        break;
    }
  };
  const ServicesPrice = (currentBooking?.services || []).reduce(
    (acc: number, val: { price: string }) => acc + parseInt(val.price),
    0,
  );

  const CoursesPrice = (currentBooking?.courses || []).reduce(
    (acc: number, val: { price: string }) =>
      acc + parseInt(val.price || val.course_installments_total),
    0,
  );
  const totalPrice = ServicesPrice + CoursesPrice;
  // console.log(ServicesPrice, 'SERVICES PRICE');
  // console.log(CoursesPrice, 'COURSES PRICE');
  // console.log(totalPrice, 'TOTAL PRICE');
  return (
    <View style={styles.container}>
      <CustomText style={styles.priceText}>
        {`Total: ${currency?.prefix}${totalPrice}${currency?.suffix} (${duration.label})`}
      </CustomText>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}>
          <FormattedMessage {...messages.cancel} style={styles.cancelText} />
        </TouchableOpacity>
        {loading ? (
          <View style={styles.saveButton}>
            <ActivityIndicator color="white" />
          </View>
        ) : (
          <RoundButton
            saveButton
            containerStyle={{
              width: '50%',
            }}
            style={styles.saveButton}
            title={translate(messages.save.scope, messages.save.options)}
            onPress={() => createOrUpdateBooking()}></RoundButton>
        )}
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    bottom: 0,
    paddingBottom: theme.insets.bottom + theme.space.s,
    width: theme.dimensions.width,
    borderTopColor: 'grey',
    borderTopWidth: 1,
    alignSelf: 'center',
    height: 120,
    backgroundColor: theme.colors.background,
  },
  priceText: {
    fontSize: 18,
    padding: theme.space.s,
  },
  saveButton: {
    flex: 1,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  cancelButton: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    borderColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  cancelText: {
    color: theme.colors.primary,
    textAlign: 'center',
  },
  saveText: { textAlign: 'center' },
}));

export type ActionType = 'add' | 'update';
export interface IBookingActionsComponentProps {
  actionType: ActionType;
}
export default BookingActionsComponent;
