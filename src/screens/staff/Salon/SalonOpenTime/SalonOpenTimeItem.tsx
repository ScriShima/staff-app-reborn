import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import useTheme from 'hooks/useTheme';
import DatePickerComponent from 'screens/staff/Appointment/components/DatePicker';
import CustomText from 'components/CustomText';

type SalonOpenTimeItemI = {
  day: string;
  timeFrom: string;
  timeTo: string;
  checkedProp?: boolean;
  onChange: (bool: boolean) => void;
  onChangeTime: (changeItem: { fromTime: Date; toTime: Date }) => void;
};

const SalonOpenTimeItem = ({
  day,
  timeFrom,
  timeTo,
  onChange,
  onChangeTime,
  checkedProp,
}: SalonOpenTimeItemI) => {
  const newDate = new Date();
  const timeToDate = new Date(
    `${newDate.getFullYear()}-${('0' + newDate.getMonth()).slice(-2)}-${(
      '0' + newDate.getDay()
    ).slice(-2)}T${timeTo}.000Z`,
  );
  const timeFromDate = new Date(
    `${newDate.getFullYear()}-${('0' + newDate.getMonth()).slice(-2)}-${(
      '0' + newDate.getDay()
    ).slice(-2)}T${timeFrom}.000Z`,
  );

  const [checked, setChecked] = useState(checkedProp || false);
  const [toTime, setToTime] = useState(timeToDate || new Date());
  const [fromTime, setFromTime] = useState(timeFromDate || new Date());

  useEffect(() => {
    setChecked(!!checkedProp);
  }, [checkedProp]);

  useEffect(() => {
    !!onChangeTime &&
      onChangeTime({
        fromTime,
        toTime,
      });
  }, [toTime, fromTime]);

  const theme = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: theme.space.s,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <BouncyCheckbox
          isChecked={checked}
          size={25}
          fillColor={theme.colors.primary}
          onPress={(bool) => {
            setChecked(bool);
            onChange(bool);
          }}
          style={{ padding: 8 }}
        />
        <CustomText>{day}</CustomText>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <DatePickerComponent
          disabled={!checked}
          smallTimePicker
          mode="time"
          title={'Shift From'}
          minimumDate={null}
          selectedDate={fromTime}
          onDateSelected={(date) => {
            setFromTime(date);
          }}></DatePickerComponent>
        <DatePickerComponent
          disabled={!checked}
          smallTimePicker
          mode="time"
          title={'Shift To'}
          minimumDate={null}
          selectedDate={toTime}
          onDateSelected={(date) => {
            setToTime(date);
          }}></DatePickerComponent>
      </View>
    </View>
  );
};

export default SalonOpenTimeItem;
