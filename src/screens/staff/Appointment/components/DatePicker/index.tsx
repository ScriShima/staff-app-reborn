import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-native-date-picker';
import { format, parse } from 'date-fns';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { selectDate } from 'containers/CurrentBooking/slice/selectors';
import { setDateAction } from 'containers/CurrentBooking/slice/actions';
import useTheme from 'hooks/useTheme';
import { BottomSheet } from 'components/BottomSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from '../../messages';
import CustomText from 'components/CustomText';
import { RoundButton } from 'components/RoundButton';
import { Picker } from '@react-native-picker/picker';
import moment from 'moment';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { translate } from 'i18n';

const DatePickerComponent: React.FC<IDatePickerComponentProps> = ({
  selectedDate,
  onDateSelected,
  title,
  minimumDate = new Date(),
  maximumDate,
  mode,
  smallTimePicker,
  disabled,
  fromAppointment,
  namePicker,
  timeFrames,
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();

  // const selectedDate = useSelector(selectDate);

  const [date, setDate] = useState<Date>(selectedDate);
  const [datePickerVisble, setDatePickerVisble] = useState(false);
  const [newDate, setNewDate] = useState<Date>();
  const [validTime, setValidTime] = useState<Date>();

  useEffect(() => {
    const formattedDate = format(date, 'yyyy-MM-dd HH:mm:ss');
    console.log(formattedDate);
  }, [date]);

  return (
    <View style={{ paddingVertical: theme.space.s }}>
      {console.log(validTime, 'VALID TIME')}
      <CustomText style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}>
        {title}
      </CustomText>
      {/* <FormattedMessage
        options={messages.date.options}
        scope={messages.date.scope}
        style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
      /> */}
      {smallTimePicker ? (
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            setDatePickerVisble(true);
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottomColor: 'grey',
            borderBottomWidth: 1,
            padding: 10,
            borderRadius: theme.space.s,
          }}>
          <CustomText>
            {selectedDate ? format(selectedDate, 'hh:mm aa') : ''}
          </CustomText>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            setDatePickerVisble(true);
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottomColor: 'grey',
            borderBottomWidth: 1,
            padding: 10,
          }}>
          <>
            <CustomText>
              {selectedDate
                ? format(selectedDate, 'E, dd MMM yyyy hh:mm aa')
                : ''}
            </CustomText>
          </>
          <MaterialCommunityIcons
            name={'chevron-down'}
            size={25}
            style={{ color: theme.colors.textColor }}
          />
        </TouchableOpacity>
      )}
      <BottomSheet
        visible={datePickerVisble}
        onBackButtonPress={() => {
          setDatePickerVisble(!datePickerVisble);
        }}
        onBackdropPress={() => {
          setDatePickerVisble(!datePickerVisble);
        }}>
        <View
          style={{
            backgroundColor: theme.colors.background,
            paddingTop: theme.space.s,
            paddingBottom: theme.insets.bottom + theme.space.s,
            borderTopLeftRadius: theme.space.s,
            borderTopRightRadius: theme.space.s,
            maxHeight: theme.dimensions.height - 200,
          }}>
          <CustomText
            style={{
              marginBottom: theme.space.s,
              fontWeight: 'bold',
              paddingHorizontal: theme.space.s,
            }}>
            {title}
          </CustomText>
          <DatePicker
            mode={mode}
            style={{ width: theme.dimensions.width }}
            date={date}
            fadeToColor="none"
            minimumDate={minimumDate}
            maximumDate={maximumDate}
            onDateChange={(selectedDate) => {
              if (mode === 'datetime') {
                if (fromAppointment === true) {
                  const selectedTime = new Date(selectedDate).getHours();
                  const isValidTime = selectedTime >= 7 && selectedTime < 20;
                  console.log(selectedTime, 'SELECTED TIME');
                  if (isValidTime) {
                    console.log('true');
                    setDate(selectedDate);
                    setValidTime(undefined);
                  } else {
                    setValidTime(selectedDate);
                  }
                }
              } else {
                setDate(selectedDate);
              }
            }}
            minuteInterval={5}
          />
          <View
            style={{
              // backgroundColor: 'red',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <RoundButton
              saveButton
              style={{
                paddingHorizontal: theme.space.s,
                paddingVertical: theme.space.xxs,
              }}
              title="Select"
              onPress={() => {
                if (validTime) {
                  dispatch(
                    showAlertAction({
                      title: translate(
                        messages.invalidTime.scope,
                        messages.invalidTime.options,
                      ),
                      duration: 3000,
                      gravity: 'top',
                      type: 'warning',
                    }),
                  );
                  setDatePickerVisble(!datePickerVisble);
                  setValidTime(undefined);
                } else {
                  onDateSelected(date);
                  // dispatch(setDateAction(date));
                  setDatePickerVisble(!datePickerVisble);
                }
              }}></RoundButton>
          </View>
        </View>
      </BottomSheet>
    </View>
  );
};
export interface IDatePickerComponentProps {
  selectedDate: Date;
  onDateSelected: (date: Date) => void;
  title: string;
  minimumDate?: Date;
  maximumDate?: Date;
  mode?: string;
  smallTimePicker?: boolean;
  disabled?: boolean;
  timeFrames?: any;
  namePicker?: string;
  fromAppointment?: boolean;
}
export default DatePickerComponent;
