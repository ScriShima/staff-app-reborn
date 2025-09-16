import React from 'react';
import { Text, View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import BookingCancelActionsComponent from '../components/BookingCancelActions';
import CancelFeesPickerComponent from '../components/CancelFeesPicker';
import useTheme from 'hooks/useTheme';

const CancelAppointmentScreen: React.FC<ICancelAppointmentScreenProps> = (
  props,
) => {
  const theme = useTheme();
  return (
    <View style={{ backgroundColor: theme.colors.background, flex: 1 }}>
      <CancelFeesPickerComponent />
      <BookingCancelActionsComponent />
    </View>
  );
};
export interface ICancelAppointmentScreenProps {}
export default CancelAppointmentScreen;
