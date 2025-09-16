import React, { useEffect, useState } from 'react';
import {
  View,
  Dimensions,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Text,
  TextBase,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { format } from 'date-fns';
import Calendar from 'react-native-big-calendar';

import useTheme from 'hooks/useTheme';
import statusColors, { ColorTypes } from 'theme/statusColors';

import useAppointmentsListSlice from './slice';
import { getAppointmentsAction, setDateIntervalAction } from './slice/actions';
import { selectCalendarInterval, selectSelectedDate } from './slice/selectors';
import { selectAppointmentsList, selectLoading } from './slice/selectors';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { getStaffAction } from 'containers/StaffList/slice/actions';
import { selectSelectedStaffId } from 'containers/StaffList/slice/selectors';
import StaffFilterCompnent from './components/StaffFilter';
import { CustomCalendarHeader } from './components/CalendarHeader';
import { WebService } from './slice/constants';
import { SCREENS } from 'navigators/constants';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import {
  initiateBookingAction,
  setDateAction,
} from 'containers/CurrentBooking/slice/actions';
import { initialState } from 'containers/CurrentBooking/slice/reducer';
import { selectStaff } from 'containers/CurrentBooking/slice/selectors';
import moment from 'moment';

const AppointmentsList: React.FC<IAppointmentsListProps> = () => {
  useAppointmentsListSlice();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useTheme();
  const [mode, setMode] = useState<'day' | '3days' | 'week'>('3days');

  /* eslint-disable @typescript-eslint/no-unused-vars */
  const listData = useSelector(selectAppointmentsList);
  const loading = useSelector(selectLoading);
  // const selectedDate = useSelector(selectSelectedDate);
  const selectedCalendarInterval = useSelector(selectCalendarInterval);
  const user = useSelector(selectUser);
  const staffId = useSelector(selectSelectedStaffId);
  const selectStaffIdBooking = useSelector(selectStaff);
  const [selectedDate, setSelectedDate] = useState(new Date());
  /* eslint-enable @typescript-eslint/no-unused-vars */

  useFocusEffect(
    React.useCallback(() => {
      console.log('focus');
      getAppointments();
    }, [selectedCalendarInterval.end, staffId]),
  );

  useEffect(() => {
    const newDate = new Date(selectedCalendarInterval.end);
    const newStartDate = new Date(selectedDate);
    console.log(mode, selectedCalendarInterval, selectedDate);
    if (mode === 'day') {
      newDate.setDate(newStartDate.getDate());
    } else if (mode === '3days') {
      newDate.setDate(newStartDate.getDate() + 2);
    } else if (mode === 'week') {
      newStartDate.setDate(selectedDate.getDate() - 3);
      newDate.setDate(selectedDate.getDate() + 3);
    }

    onChangeDate([newStartDate, newDate]);
  }, [mode]);

  useEffect(() => {
    if (user && user.reference_data) {
      dispatch(getStaffAction({ salon_id: user.reference_data.salon }));
    }
  }, [user]);

  const getAppointments = () => {
    if (selectedCalendarInterval) {
      console.log(selectedCalendarInterval);
      if (staffId == 'all') {
        dispatch(
          getAppointmentsAction(WebService.GET_APPOINTMENTS, {
            date_start: format(selectedCalendarInterval.start, 'yyyy-MM-dd'),
            date_end: format(selectedCalendarInterval.end, 'yyyy-MM-dd'),
            version: 2,
          }),
        );
      } else {
        dispatch(
          getAppointmentsAction(WebService.GET_APPOINTMENTS_BY_STAFF_ID, {
            from_days: format(selectedCalendarInterval.start, 'yyyy-MM-dd'),
            to_days: format(selectedCalendarInterval.end, 'yyyy-MM-dd'),
            staff_id: staffId,
          }),
        );
      }
    }
  };

  const onPress = (event: any) => {
    if (event.type === 'service' || event.type === 'course') {
      console.log(
        event.id,
        'EVENT ID------------------------------------------------------',
      );
      navigation.navigate(
        SCREENS.BOOKING_DETAILS as never,
        {
          bookingId: event.id,
        } as never,
      );
    } else if (event.type === 'busy_time') {
      navigation.navigate(
        SCREENS.BOOKING_DETAILS as never,
        {
          bookingId: event.id,
        } as never,
      );
    }
  };

  const onChangeDate = ([startdate, endDate]: Array<Date>) => {
    if (mode === 'week') {
      const newDate = new Date();
      newDate.setDate(startdate.getDate() + 3);
      setSelectedDate(newDate);
    } else setSelectedDate(startdate);

    if (
      startdate.getDate() != selectedCalendarInterval.start.getDate() ||
      endDate.getDate() != selectedCalendarInterval.end.getDate()
    ) {
      dispatch(setDateIntervalAction(startdate, endDate));
    }
  };

  return (
    <>
      {loading && (
        <View style={styles.activityIndicatorContainer}>
          <ActivityIndicator color={theme.colors.primary} size="large" />
        </View>
      )}
      <StaffFilterCompnent />
      <Calendar
        scrollOffsetMinutes={420}
        hideNowIndicator
        events={listData}
        height={50}
        eventCellStyle={(item) => {
          return { backgroundColor: statusColors[item.status as ColorTypes] };
        }}
        bodyContainerStyle={{ backgroundColor: theme.colors.background }}
        // date={new Date()}
        onPressCell={(date) => {
          const selectedTime = moment(date).format('HH:mm');
          const minTime = '07:00';
          const maxTime = '20:00';

          // Проверяем, находится ли выбранное время в пределах временного интервала
          if (
            moment(selectedTime, 'HH:mm').isBetween(
              moment(minTime, 'HH:mm'),
              moment(maxTime, 'HH:mm'),
              undefined,
              '[]',
            )
          ) {
            dispatch(
              initiateBookingAction(
                { ...initialState.booking, staff: selectStaffIdBooking },
                0,
              ),
            );
            dispatch(setDateAction(date));
            navigation.navigate(SCREENS.ADD_APPOINTMENT as never);
          }
        }}
        onPressEvent={onPress}
        onChangeDate={onChangeDate}
        swipeEnabled
        mode={mode || '3days'}
        renderHeader={(props) => (
          <CustomCalendarHeader
            customMode={mode}
            setMode={setMode}
            {...props}
          />
        )}
      />
    </>
  );
};

const styles = StyleSheet.create({
  activityIndicatorContainer: {
    position: 'absolute',
    zIndex: 10,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: Dimensions.get('screen').width,
    height: Dimensions.get('screen').height - 100,
  },
});

export interface IAppointmentsListProps {}
export default AppointmentsList;
