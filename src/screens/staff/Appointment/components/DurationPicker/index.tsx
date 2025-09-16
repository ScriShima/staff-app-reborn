import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import useTheme from 'hooks/useTheme';
import { BottomSheet } from 'components/BottomSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import {
  selectCourses,
  selectDuration,
  selectServices,
} from 'containers/CurrentBooking/slice/selectors';
import { setDurationAction } from 'containers/CurrentBooking/slice/actions';
import { DURATIONS } from './constants';
import messages from '../../messages';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import { background } from 'native-base/lib/typescript/theme/styled-system';

const DurationPickerComponent: React.FC<
  IDurationPickerComponentProps
> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const duration = useSelector(selectDuration);
  const services = useSelector(selectServices);
  const courses = useSelector(selectCourses);
  const [durationLabel, setDurationLabel] = useState('0min');

  const [totalDuration, setTotalDuration] = useState(0);
  // console.log(services, 'services');
  useEffect(() => {
    // Общее время и длительность для services
    let totalServicesDuration = 0;
    let servicesDurationLabel = '';

    if (services?.length > 0) {
      console.log('SERVICES TRUE');
      console.log(services, 'SERVICES');
      totalServicesDuration = services.reduce(
        (acc, cur) => acc + Number(cur.duration),
        0,
      );

      const hours = Math.floor(totalServicesDuration / 60);
      const remainingMinutes = totalServicesDuration % 60;

      const formatedHours = hours > 0 ? `${hours}h` : '';
      const formattedMinutes =
        remainingMinutes > 0 ? ` ${remainingMinutes}min` : '0min';
      servicesDurationLabel = formatedHours + formattedMinutes;
    }

    // Общее время и длительность для courses
    let totalCoursesDuration = 0;
    let coursesDurationLabel = '';

    if (courses?.length > 0) {
      totalCoursesDuration = courses.reduce(
        (acc, cur) => acc + Number(cur.duration),
        0,
      );

      const hours = Math.floor(totalCoursesDuration / 60);
      const remainingMinutes = totalCoursesDuration % 60;

      const formatedHours = hours > 0 ? `${hours}h` : '';
      const formattedMinutes =
        remainingMinutes > 0 ? ` ${remainingMinutes}min` : '0min';
      coursesDurationLabel = formatedHours + formattedMinutes;
    }

    // Общая длительность и метка
    const totalDuration = totalServicesDuration + totalCoursesDuration;
    const hours = Math.floor(totalDuration / 60);
    const remainingMinutes = totalDuration % 60;

    const formatedHours = hours > 0 ? `${hours}h` : '';
    const formattedMinutes =
      remainingMinutes > 0 ? ` ${remainingMinutes}min` : '0min';
    const fulldurationLabel = formatedHours + formattedMinutes;
    const fullDuration = {
      label: fulldurationLabel,
      value: totalDuration,
    };

    console.log(fullDuration, 'FULLDURATION');
    setDurationLabel(fulldurationLabel);
    dispatch(setDurationAction(fullDuration));
  }, [services, courses]);

  const [durationsListvisibe, setDurationsListvisibe] = useState(false);

  return (
    <View style={{ paddingVertical: theme.space.s }}>
      <FormattedMessage
        options={messages.duration.options}
        scope={messages.duration.scope}
        style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
      />
      <TouchableOpacity
        disabled
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomColor: 'grey',
          borderBottomWidth: 1,
          padding: 10.1,
        }}>
        <>
          <CustomText>{durationLabel}</CustomText>
          <IconComponent
            color={theme.colors.background}
            iconSet="MaterialCommunityIcons"
            name={'chevron-down'}
            size={25}
          />
        </>
      </TouchableOpacity>
      {/* <BottomSheet
        visible={durationsListvisibe}
        onBackButtonPress={() => {
          setDurationsListvisibe(!durationsListvisibe);
        }}
        onBackdropPress={() => {
          setDurationsListvisibe(!durationsListvisibe);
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
          <FormattedMessage
            options={messages.duration.options}
            scope={messages.duration.scope}
            style={{
              padding: theme.space.m,
              fontWeight: 'bold',
            }}
          />
          <FormattedMessage>durationLabel</FormattedMessage>
        </View>
      </BottomSheet> */}
    </View>
  );
};
export interface IDurationPickerComponentProps {}
export default DurationPickerComponent;
