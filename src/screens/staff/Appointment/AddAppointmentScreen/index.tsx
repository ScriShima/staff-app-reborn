import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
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
  selectDate,
  selectStaff,
} from 'containers/CurrentBooking/slice/selectors';
import AlreadyBookedTimeComponent from '../components/AlreadyBookedTime';
import {
  setDateAction,
  setSelectedclientAction as setSelectedClientForCurrentBookingAction,
  setSelectedStaffAction,
} from 'containers/CurrentBooking/slice/actions';
import { IBookingStaff } from 'containers/currentBooking/slice/types';
import { translate } from 'i18n';
import messages from '../messages';
import useCurrentBookingSlice from 'containers/CurrentBooking/slice';
import useStaffShiftsSlice from 'containers/StaffShifts/slice';
import { selectStaffShifts } from 'containers/StaffShifts/slice/selectors';
import { getStaffAction } from 'containers/StaffShifts/slice/actions';
import { selectUser } from 'containers/AuthHelper/slice/selectors';

const AddAppointmentScreen: React.FC<IAddAppointmentScreenProps> = (props) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  useCurrentBookingSlice();
  useStaffShiftsSlice();
  const bookingType = useSelector(selectBookingType);
  const client = useSelector(selectClient);
  const staff = useSelector(selectStaff);
  const date = useSelector(selectDate);
  const dateShifts = useSelector(selectStaffShifts);
  const user = useSelector(selectUser);
  const selectedStaff = {
    id: user.reference_data.id,
    full_name: user.reference_data.full_name,
  };

  useEffect(() => {
    if (staff) {
      console.log(staff.id, 'STAFF ID');
      console.log(staff, 'stafffffff');
      dispatch(getStaffAction({ id: staff.id }));
    }
  }, [staff]);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingTop: 16,
      }}>
      <CurrentBookingContainer />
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
        <ServiceTypePicker addAppointment={true} />

        {bookingType == 'service' && <ServicePicker client={client} />}
        {bookingType == 'course' && <CoursePickerComponent client={client} />}
        {bookingType != 'membership' && (
          <>
            <StaffPickerComponent
              selectedStaff={
                staff || selectedStaff || { id: '', full_name: '' }
              }
              onStaffSelected={({ id, full_name }: IBookingStaff) => {
                dispatch(setSelectedStaffAction({ id, full_name }));
              }}
            />
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 2 }}>
                <DatePickerComponent
                  fromAppointment={true}
                  mode="datetime"
                  title={translate(messages.date.scope, messages.date.options)}
                  selectedDate={date}
                  timeFrames={dateShifts}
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
        <BookingActionsComponent actionType={'add'} />
      )}
      <AlreadyBookedTimeComponent />
    </View>
  );
};
export interface IAddAppointmentScreenProps {}
export default AddAppointmentScreen;
