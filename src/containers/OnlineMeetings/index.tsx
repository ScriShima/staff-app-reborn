import React, { useEffect } from 'react';
import { Text, View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import useOnlineMeetingsSlice from './slice';

const OnlineMeetingsContainer: React.FC<IOnlineMeetingsContainerProps> = (
  props,
) => {
  useOnlineMeetingsSlice();
  return <></>;
};
export interface IOnlineMeetingsContainerProps {}
export default OnlineMeetingsContainer;
