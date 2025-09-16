import React, { useEffect } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { CustomTabNavigator } from 'navigators/CustomTabNavigator';
import { SCREENS } from 'navigators/constants';
import TaskList from 'containers/TaskList';
import BookingsList from 'containers/AppointmentsList/BookingsList';
import useTheme from 'hooks/useTheme';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { useDispatch, useSelector } from 'react-redux';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { RoundButton } from 'components/RoundButton';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getLocationAction } from 'containers/Locations/slice/actions';
import useLocationSlice from 'containers/Locations/slice';

const SalonScreen: React.FC<ISalonScreenProps> = (props: ISalonScreenProps) => {
  const theme = useTheme();
  const user = useSelector(selectUser);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  useLocationSlice();

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getLocationAction({}));
    }, []),
  );

  return (
    <>
      <RoundButton
        saveButton
        onPress={() => {
          navigation.navigate(SCREENS.SALON_WORK_TIME);
        }}
        title="Open Time"></RoundButton>
    </>
  );
};

export interface ISalonScreenProps {}
export default SalonScreen;
