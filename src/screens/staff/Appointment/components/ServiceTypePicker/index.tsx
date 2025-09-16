import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { FormattedMessage } from 'components/FormattedMessage';

import { APPOINTMENT_TYPES, APPOINTMENT_TYPES_LABELS } from './constants';
import useTheme from 'hooks/useTheme';
import { BottomSheet } from 'components/BottomSheet';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { selectBookingType } from 'containers/CurrentBooking/slice/selectors';
import {
  clearCoursesAction,
  clearProductCategoriesAction,
  clearServicesAction,
  setDurationAction,
  setSelectedServiceTypeAction,
} from 'containers/CurrentBooking/slice/actions';

import messages from '../../messages';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';

const ServiceTypePicker: React.FC<IServiceTypePickerProps> = ({
  addAppointment,
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const appointmentType = useSelector(selectBookingType);
  const [serviceTypeListvisibe, setServiceTypeListvisibe] = useState(false);
  return (
    <>
      <View style={{ paddingVertical: theme.space.s }}>
        <FormattedMessage
          options={messages.appointmentType.options}
          scope={messages.appointmentType.scope}
          style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
        />
        <TouchableOpacity
          disabled={!addAppointment}
          onPress={() => {
            setServiceTypeListvisibe(true);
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
            <CustomText style={{ color: addAppointment ? 'black' : 'grey' }}>
              {APPOINTMENT_TYPES_LABELS[appointmentType]}
            </CustomText>
            <IconComponent
              iconSet="MaterialCommunityIcons"
              name={'chevron-down'}
              color={addAppointment ? 'black' : 'grey'}
              size={25}
            />
          </>
        </TouchableOpacity>
        <BottomSheet
          visible={serviceTypeListvisibe}
          onBackButtonPress={() => {
            setServiceTypeListvisibe(!serviceTypeListvisibe);
          }}
          onBackdropPress={() => {
            setServiceTypeListvisibe(!serviceTypeListvisibe);
          }}>
          <View
            style={{
              backgroundColor: theme.colors.background,
              paddingTop: theme.space.s,
              paddingBottom: theme.insets.bottom + theme.space.s,
              borderTopLeftRadius: theme.space.s,
              borderTopRightRadius: theme.space.s,
            }}>
            <FormattedMessage
              options={messages.appointmentType.options}
              scope={messages.appointmentType.scope}
              style={{
                padding: theme.space.m,
                fontWeight: 'bold',
              }}
            />
            {APPOINTMENT_TYPES.map((appType) => (
              <TouchableOpacity
                key={appType.value}
                style={{ padding: theme.space.m }}
                onPress={() => {
                  console.log(addAppointment);
                  console.log(appType.value, 'apptype value');
                  setServiceTypeListvisibe(!serviceTypeListvisibe);
                  dispatch(setSelectedServiceTypeAction(appType.value));
                  if (addAppointment === true) {
                    dispatch(clearServicesAction());
                    dispatch(clearCoursesAction());
                    dispatch(setDurationAction({ label: '0min', value: 0 }));
                  }
                }}>
                <CustomText> {appType.label}</CustomText>
              </TouchableOpacity>
            ))}
          </View>
        </BottomSheet>
      </View>
    </>
  );
};
export interface IServiceTypePickerProps {
  addAppointment?: boolean;
}
export default ServiceTypePicker;
