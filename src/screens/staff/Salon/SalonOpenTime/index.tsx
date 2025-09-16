import React, { useEffect, useState } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import SalonOpenTimeItem from './SalonOpenTimeItem';
import { selectLocations } from 'containers/Locations/slice/selectors';
import { updateLocationAction } from 'containers/Locations/slice/actions';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
function dayOfWeekAsString(dayIndex: number) {
  return (
    [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ][dayIndex] || ''
  );
}

const SalonWorkTimeScreen: React.FC<ISalonWorkTimeScreenProps> = (
  props: ISalonWorkTimeScreenProps,
) => {
  const theme = useTheme();
  const user = useSelector(selectUser);
  const navigation = useNavigation();
  const locations = useSelector(selectLocations);
  const dispatch = useDispatch();

  const [weekdays, setWeekdays] = useState<
    {
      weekday: string;
      is_open: boolean;
      time_from: string;
      time_to: string;
      weekdayNumber: number;
    }[]
  >([]);

  const userLocation = locations?.find(
    (item) => Number(item.id) === Number(user.reference_data.salon),
  );

  useEffect(() => {
    if (userLocation) {
      let bufWeekdays = [];
      for (let index = 1; index < 8; index++) {
        bufWeekdays.push({
          weekdayNumber: index - 1,
          weekday: dayOfWeekAsString(index - 1),
          is_open: !!Number(userLocation[`wd${index}_is_open`]),
          time_from: userLocation[`wd${index}_time_from`],
          time_to: userLocation[`wd${index}_time_to`],
        });
      }
      setWeekdays(bufWeekdays);
    }
  }, [userLocation]);

  function updateOpenCloseTime() {
    let data = {
      id: user.reference_data.salon,
    };
    weekdays.forEach((item) => {
      data = {
        ...data,
        ...{
          [`wd${item.weekdayNumber + 1}_is_open`]: Number(item.is_open),
          [`wd${item.weekdayNumber + 1}_time_from`]: item.time_from,
          [`wd${item.weekdayNumber + 1}_time_to`]: item.time_to,
        },
      };
    });

    Toast.show({
      text1: 'Shifts updated successfully',
      visibilityTime: 3000,
    });

    dispatch(updateLocationAction(data));
  }

  return (
    <ScrollView style={{ flex: 1, paddingBottom: theme.space.xl }}>
      <ScrollView>
        {weekdays.map((item) => {
          return (
            <SalonOpenTimeItem
              onChangeTime={({ fromTime, toTime }) => {
                const fromTimeString = `${('0' + fromTime.getUTCHours()).slice(
                  -2,
                )}:${('0' + fromTime.getUTCMinutes()).slice(-2)}:00`;
                const toTimeString = `${('0' + toTime.getUTCHours()).slice(
                  -2,
                )}:${('0' + toTime.getUTCMinutes()).slice(-2)}:00`;

                const bufWeekday = weekdays.find(
                  (el) => item.weekdayNumber === el.weekdayNumber,
                );

                if (!bufWeekday) return;

                bufWeekday.time_from = fromTimeString;
                bufWeekday.time_to = toTimeString;
                setWeekdays(
                  [
                    ...weekdays.filter(
                      (el) => item.weekdayNumber !== el.weekdayNumber,
                    ),
                    bufWeekday,
                  ].sort((a, b) => {
                    return a.weekdayNumber - b.weekdayNumber;
                  }),
                );
              }}
              checkedProp={item.is_open}
              onChange={(bool) => {
                const bufWeekday = weekdays.find(
                  (el) => item.weekdayNumber === el.weekdayNumber,
                );

                if (!bufWeekday) return;

                bufWeekday.is_open = bool;
                setWeekdays(
                  [
                    ...weekdays.filter(
                      (el) => item.weekdayNumber !== el.weekdayNumber,
                    ),
                    bufWeekday,
                  ].sort((a, b) => {
                    return a.weekdayNumber - b.weekdayNumber;
                  }),
                );
              }}
              day={item.weekday}
              timeFrom={item.time_from}
              timeTo={item.time_to}
            />
          );
        })}
      </ScrollView>
      <RoundButton
        saveButton
        onPress={updateOpenCloseTime}
        style={{ paddingVertical: theme.space.s, margin: theme.space.s }}
        title="Update"
      />
    </ScrollView>
  );
};

export interface ISalonWorkTimeScreenProps {}
export default SalonWorkTimeScreen;
