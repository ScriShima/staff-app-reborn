import React from 'react';
import { Text, View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import BusyTime from 'containers/BusyTime';

const AddBusyTimeScreen: React.FC<IAddBusyTimeScreenProps> = (props) => {
  console.log(props.route);
  return (
    <>
      <BusyTime actionType={props.route?.params?.actionType || 'add'} />
    </>
  );
};
export interface IAddBusyTimeScreenProps {
  route: { params: { actionType: 'add' | 'update' } };
}
export default AddBusyTimeScreen;
