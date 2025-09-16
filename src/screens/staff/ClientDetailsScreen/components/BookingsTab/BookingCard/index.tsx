import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';

type BookingCardProps = {
  title: string;
  duration: string;
  staffName: string;
  date?: string;
  time: string;
  status: string;
  salon?: string;
  onPress?: () => void;
};
const BookingCard = ({
  duration,
  staffName,
  title,
  date,
  time,
  status,
  onPress,
  salon,
}: BookingCardProps) => {
  const styles = makeStyles();
  const theme = useTheme();
  let day, month, year, dateObj, dayName;
  if (date) {
    dateObj = new Date(date);

    if (dateObj) {
      day = ('0' + dateObj.getDate()).slice(-2);

      month = dateObj.toLocaleString('default', { month: 'long' });
      year = dateObj.getFullYear();
      dayName = dateObj.toLocaleString('default', { weekday: 'long' });
    }
  }

  console.log(month, year);

  return (
    <TouchableOpacity
      disabled={!onPress}
      onPress={onPress}
      style={styles.container}>
      <View style={{ justifyContent: 'center' }}>
        <CustomText style={styles.title}>{day}</CustomText>
        <CustomText style={styles.textDefault}>
          {month} {year}
        </CustomText>
      </View>
      <View style={{ width: '60%' }}>
        <CustomText style={styles.textDefault}>
          {dayName} {time?.slice(0, 5)}
          <CustomText style={[styles.textDefault, { color: 'gray' }]}>
            {' '}
            {status?.toUpperCase()}
          </CustomText>
        </CustomText>
        <CustomText
          numberOfLines={2}
          style={[
            styles.textDefault,
            { color: theme.colors.primary, height: 39 },
          ]}>
          {title}
        </CustomText>
        {!!duration && !!staffName && (
          <CustomText style={styles.textDefault}>
            {duration} minutes with{' '}
            <CustomText style={[styles.textDefault, { color: 'red' }]}>
              {staffName}
            </CustomText>
          </CustomText>
        )}

        {!duration && !!staffName && !!salon && (
          <CustomText style={[styles.textDefault]}>
            {salon} -{' '}
            <CustomText style={[styles.textDefault, { color: 'red' }]}>
              {staffName}
            </CustomText>
          </CustomText>
        )}
      </View>
    </TouchableOpacity>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'space-between',
    backgroundColor: theme.colors.background,
    flexDirection: 'row',
    ...theme.defaultShadow,

    borderRadius: theme.space.s,

    marginHorizontal: theme.space.xs,
    marginBottom: theme.space.s,

    padding: theme.space.s,
  },

  title: {
    fontSize: theme.fontSizes.h3.md,
  },
  textDefault: {
    fontSize: theme.fontSizes.medium,
  },
}));

export default BookingCard;
