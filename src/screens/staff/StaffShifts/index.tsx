import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import StaffShiftsItem from './StaffShiftsItem';
import { useDispatch, useSelector } from 'react-redux';
import {
  getStaffAction,
  updateStaffShiftAction,
} from 'containers/StaffShifts/slice/actions';
import {
  selectLoading,
  selectStaffShifts,
} from 'containers/StaffShifts/slice/selectors';
import DatePicker from 'react-native-date-picker';
import useTheme from 'hooks/useTheme';
import moment from 'moment';
import DatePickerComponent from '../Appointment/components/DatePicker';
import useStaffShiftsSlice from 'containers/StaffShifts/slice';
import { RoundButton } from 'components/RoundButton';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { useNavigation } from '@react-navigation/native';

type StaffShiftsI = {
  route: {
    params: {
      staff_id: string;
    };
  };
};

type apiShiftI = {
  id: string | number;
  date: string;
  staff_id: string;
  time_in: string;
  time_out: string;
};

export default function StaffShifts({ route }: StaffShiftsI) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  useStaffShiftsSlice();

  const staffShiftsList = useSelector(selectStaffShifts);
  const [fromDate, setFromDate] = useState(
    new Date(new Date().setDate(new Date().getDate() - 7)),
  );
  const [checkedShifts, setCheckedShifts] = useState<apiShiftI[]>([]);
  const [toDate, setToDate] = useState(new Date());
  const loading = useSelector(selectLoading);
  const [date, setDate] = useState(new Date());
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);

  useEffect(() => {
    if (fromDate && toDate && loading === false)
      dispatch(
        getStaffAction({
          staff_id: route.params.staff_id,
          from_date: moment(fromDate).format('YYYY-MM-DD'),
          to_date: moment(toDate).format('YYYY-MM-DD'),
        }),
      );
  }, [fromDate, toDate, loading]);

  const realShiftList = [];

  const shiftItem = {
    staff_id: route.params.staff_id,
    time_in_set: '10:00:00',
    time_out_set: '20:00:00',
  };

  useEffect(() => {
    setCheckedShifts(
      staffShiftsList.map((apiItem) => ({
        id: apiItem.id,
        date: apiItem.shift_date,
        staff_id: apiItem.staff_id,
        time_in: apiItem.time_in_set,
        time_out: apiItem.time_out_set,
      })),
    );
  }, [staffShiftsList]);

  let indexDate = new Date(fromDate);

  for (let index = 0; index < 7; index++) {
    const itemDate = moment(indexDate).format('YYYY-MM-DD');
    console.log(index, itemDate);

    const apiItem = staffShiftsList?.find(
      (item) => item.shift_date === itemDate,
    );

    if (!!apiItem) {
      realShiftList.push({ ...apiItem, checked: true });
      console.log('checked', apiItem);
    } else {
      realShiftList.push({
        ...shiftItem,
        shift_date: itemDate,
        id: index,
      });
    }

    const bufDate = new Date(indexDate);

    indexDate = new Date(bufDate.setDate(bufDate.getDate() + 1));
  }

  function updateShifts() {
    dispatch(updateStaffShiftAction({ shifts: checkedShifts }));
    Toast.show({
      text1: 'Shifts updated',
      visibilityTime: 5000,
    });
    // navigation.goBack();
    // navigation.goBack();
  }

  console.log(staffShiftsList, 'wihwiwojefj', realShiftList);

  return (
    <>
      <View style={{ paddingHorizontal: theme.space.s }}>
        <DatePickerComponent
          mode="date"
          title={'Shift From'}
          selectedDate={fromDate}
          minimumDate={null}
          maximumDate={new Date(new Date().setDate(new Date().getDate() - 7))}
          onDateSelected={(date) => {
            const toDate = new Date(date);
            toDate.setDate(date.getDate() + 7);
            setToDate(toDate);

            setFromDate(date);
          }}
        />
        <DatePickerComponent
          mode="date"
          title={'Shift To'}
          selectedDate={toDate}
          minimumDate={null}
          maximumDate={maxDate}
          onDateSelected={(date) => {
            const fromDate = new Date(date);
            fromDate.setDate(date.getDate() - 7);
            setFromDate(fromDate);

            setToDate(date);
          }}
        />
      </View>

      <ScrollView>
        {realShiftList.map((item) => {
          const date = new Date(item.shift_date);
          const dayName = date.toLocaleString('default', { weekday: 'long' });

          return (
            <StaffShiftsItem
              onChangeTime={({ fromTime, toTime }) => {
                const fromTimeString = `${('0' + fromTime.getUTCHours()).slice(
                  -2,
                )}:${('0' + fromTime.getUTCMinutes()).slice(-2)}:00`;
                const toTimeString = `${('0' + toTime.getUTCHours()).slice(
                  -2,
                )}:${('0' + toTime.getUTCMinutes()).slice(-2)}:00`;

                setCheckedShifts([
                  ...checkedShifts.filter((el) => el.id !== item.id),

                  {
                    id: item.id,
                    date: item.shift_date,
                    staff_id: item.staff_id,
                    time_in: fromTimeString,
                    time_out: toTimeString,
                  },
                ]);
              }}
              checkedProp={item.checked}
              onChange={(bool) => {
                if (bool)
                  setCheckedShifts(
                    checkedShifts.concat([
                      {
                        id: item.id,
                        date: item.shift_date,
                        staff_id: item.staff_id,
                        time_in: item.time_in_set,
                        time_out: item.time_out_set,
                      },
                    ]),
                  );
                else
                  setCheckedShifts(
                    checkedShifts.filter((el) => el.id !== item.id),
                  );
              }}
              day={dayName}
              timeFrom={item.time_in_set}
              timeTo={item.time_out_set}></StaffShiftsItem>
          );
        })}
      </ScrollView>
      <RoundButton
        saveButton
        onPress={updateShifts}
        style={{ paddingVertical: theme.space.s, margin: theme.space.s }}
        title="Update"
      />
    </>
  );
}
