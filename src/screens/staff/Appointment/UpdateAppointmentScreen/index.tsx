import React, { useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import ContactListPickerContainer from 'containers/ContactsList/ContactPicker';
import ServiceTypePicker from '../components/ServiceTypePicker';
import useTheme from 'hooks/useTheme';
import StaffPickerComponent from '../components/StaffPicker';
import ServicePicker from '../components/ServicePicker';
import DatePickerComponent from '../components/DatePicker';
import DurationPickerComponent from '../components/DurationPicker';
import BookingActionsComponent from '../components/BookingActions';
import { ScrollView } from 'react-native-gesture-handler';
import NotesInputComponent from '../components/NotesInput';
import CurrentBookingContainer from 'containers/CurrentBooking';
import CoursePickerComponent from '../components/CoursesPicker';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectBookingType,
  selectClient,
  selectCurrentBooking,
  selectDate,
  selectStaff,
} from 'containers/CurrentBooking/slice/selectors';
import {
  setDateAction,
  setSelectedclientAction as setSelectedClientForCurrentBookingAction,
  setSelectedServiceTypeAction,
  setSelectedStaffAction,
  setTitleAction,
} from 'containers/CurrentBooking/slice/actions';
import { IBookingStaff } from 'containers/currentBooking/slice/types';
import { translate } from 'i18n';
import messages from '../messages';

import AlreadyBookedTimeComponent from '../components/AlreadyBookedTime';
import StatusPickerComponent from '../components/StatusPicker';

const UpdateAppointmentScreen: React.FC<IUpdateAppointmentScreenProps> = (
  props,
) => {
  const dispatch = useDispatch();

  const theme = useTheme();
  const bookingType = useSelector(selectBookingType);
  const client = useSelector(selectClient);
  const staff = useSelector(selectStaff);
  const date = useSelector(selectDate);
  const currentBooking = useSelector(selectCurrentBooking);

  useEffect(() => {
    if (currentBooking?.courses?.length > 0) {
      dispatch(setSelectedServiceTypeAction('course'));
    } else {
      dispatch(setSelectedServiceTypeAction('service'));
    }
  }, []);

  let title = '';
  if (currentBooking?.services?.length > 0) {
    if (currentBooking?.courses?.length > 0) {
      title = `${
        currentBooking?.services?.length + currentBooking?.courses?.length
      } services`;
    } else {
      title = `${currentBooking?.services?.length} appointments`;
    }
  } else if (currentBooking?.courses?.length > 0) {
    title = `${currentBooking?.courses?.length} courses`;
  } else {
    title = '';
  }
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingTop: 16,
      }}>
      <CurrentBookingContainer actionType={'update'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
          paddingHorizontal: theme.space.s,
          marginBottom: theme.insets.bottom + 120,
        }}>
        <ContactListPickerContainer
          selectedClient={
            client || {
              id: '',
              avatar: '',
              name: '',
              surname: '',
              phone: '',
            }
          }
          onClientSelected={({ id, avatar, name, surname, phone }: any) => {
            dispatch(
              setSelectedClientForCurrentBookingAction({
                id,
                avatar,
                name,
                surname,
                phone,
              }),
            );
          }}
        />

        <View>
          <Text
            style={{
              color: 'black',
              fontSize: 16,
              fontWeight: '600',
              marginVertical: 10,
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
            }}>
            Title
          </Text>
          <TextInput
            defaultValue={title}
            style={{
              color: 'black',
              fontSize: 16,
              fontWeight: '600',
              borderBottomColor: 'grey',
              borderBottomWidth: 1,
              padding: 10,
            }}
            placeholder={'Title'}
            placeholderTextColor={theme.colors.contrast}
            onChangeText={(title) => {
              dispatch(setTitleAction(title));
            }}
          />
        </View>

        <ServiceTypePicker addAppointment={false} />

        {bookingType == 'service' && <ServicePicker client={client} />}
        {bookingType == 'course' && <CoursePickerComponent client={client} />}
        <StatusPickerComponent />

        {bookingType != 'membership' && (
          <>
            <StaffPickerComponent
              selectedStaff={staff || { id: '', full_name: '' }}
              onStaffSelected={({ id, full_name }: IBookingStaff) =>
                dispatch(setSelectedStaffAction({ id, full_name }))
              }
            />

            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 2 }}>
                <DatePickerComponent
                  mode={'datetime'}
                  fromAppointment={true}
                  title={translate(messages.date.scope, messages.date.options)}
                  selectedDate={date}
                  onDateSelected={(date) => {
                    dispatch(setDateAction(date));
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <DurationPickerComponent />
              </View>
            </View>

            <NotesInputComponent />
          </>
        )}
      </ScrollView>

      {bookingType != 'membership' && (
        <BookingActionsComponent actionType={'update'} />
      )}
      <AlreadyBookedTimeComponent />
    </View>
  );
};
export interface IUpdateAppointmentScreenProps {}
export default UpdateAppointmentScreen;
