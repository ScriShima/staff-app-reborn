import CustomText from 'components/CustomText';
import { format } from 'date-fns';
import React from 'react';
import { StyleProp } from 'react-native';
import { View } from 'react-native';

import { makeStyleSheet } from 'utils/makeStyleSheet';

const BookingHeaderComponent: React.FC<IBookingHeaderComponentProps> = ({
  date,
  time,
}) => {
  const styles = makeStyles();
  return (
    <View style={[styles.container]}>
      <CustomText style={styles.date}>
        {format(new Date(date), 'dd MMM yyyy')}
      </CustomText>
      <CustomText style={styles.dateDetails}>
        {format(new Date(date), 'EEEE')} at {time.slice(0, 5)}
      </CustomText>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.s,
  },
  date: {
    fontSize: theme.fontSizes.h3.lg,
    paddingBottom: theme.space.m,
  },
  dateDetails: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.textColor,
  },
}));

export interface IBookingHeaderComponentProps {
  date: string;
  time: string;
}
export default BookingHeaderComponent;
