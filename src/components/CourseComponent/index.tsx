import { StyleSheet, View } from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { useSelector } from 'react-redux';
import CustomText from 'components/CustomText';

export default function CourseComponent({
  course,
}: {
  course: {
    title: string;
    price: string;
    is_paid: string;
    installments?: any[];
    services?: any[];
    sessions?: any[];
  };
}) {
  const theme = useTheme();
  const styles = makeStyle();
  const currency = useSelector(selectCurrency);
  return (
    <View style={styles.container}>
      <View style={styles.courseContainer}>
        <CustomText numberOfLines={2} style={styles.courseTitle}>
          {course.title}
        </CustomText>
        <View>
          <CustomText style={styles.priceText}>
            {currency?.prefix}
            {course?.price}
            {currency?.suffix}
          </CustomText>
          <CustomText
            style={[
              styles.priceText,
              {
                color: Number(course.is_paid)
                  ? theme.colors.success
                  : theme.colors.error,
              },
            ]}>
            {Number(course.is_paid) ? 'paid' : 'not paid'}
          </CustomText>
        </View>
      </View>
      <View style={styles.servicesContainer}>
        {(course.services || course.installments)?.map((service) => {
          return !!service.title ? (
            <CustomText>{service.title}</CustomText>
          ) : (
            <View style={{ flexDirection: 'row' }}>
              <CustomText style={[styles.priceText, { textAlign: 'left' }]}>
                {currency?.prefix}
                {service.price}
                {currency?.suffix}{' '}
              </CustomText>
              <CustomText
                style={[
                  styles.priceText,
                  {
                    color: Number(service.is_paid)
                      ? theme.colors.success
                      : theme.colors.error,
                  },
                ]}>
                {Number(service.is_paid) ? 'paid' : 'not paid'}
              </CustomText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const makeStyle = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.xs,
    borderRadius: theme.space.s,
    borderWidth: 1,
    borderColor: theme.colors.textColor,
    marginBottom: theme.space.s,
  },
  headline: {
    color: theme.colors.textColor,
    fontWeight: '600',
    borderBottomColor: 'grey',
    borderBottomWidth: 1,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.space.s,
  },
  servicesContainer: {
    marginLeft: theme.space.xs,
    marginBottom: theme.space.xs,
  },
  courseListHeadline: {
    color: theme.colors.textColor,
    borderBottomColor: 'grey',
    borderBottomWidth: 1,
    fontSize: theme.fontSizes.large,
  },
  courseContainer: {
    padding: theme.space.xs,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  courseTitle: {
    color: theme.colors.textColor,
    fontSize: theme.fontSizes.medium,
    width: '70%',
  },
  priceText: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.medium,
    textAlign: 'right',
  },
}));
