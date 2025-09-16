import { View, Text, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/staff/Appointment/messages';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import {
  IBookingProduct,
  IBookingService,
} from 'containers/currentBooking/slice/types';
import CustomText from 'components/CustomText';
import {
  deleteSelectedCourseAction,
  deleteSelectedProductAction,
  deleteSelectedServiceAction,
} from 'containers/CurrentBooking/slice/actions';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import IconComponent from 'components/IconComponent/IconComponent';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import {
  deleteSelectedCourseCategoryAction,
  getCoursesListActions,
} from 'containers/CoursesList/slice/actions';
import useCoursesListSlice from 'containers/CoursesList/slice';
import {
  selectCourseCategory,
  selectCoursesList,
} from 'containers/CoursesList/slice/selectors';

const CoursesChargePicker: React.FC<
  IServiceChargePickerComponentProps
> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const currency = useSelector(selectCurrency);
  const courses = useSelector(selectCourseCategory);
  const navigation = useNavigation();

  const navigateToCourses = () => {
    navigation.navigate(SCREENS.COURSES_LIST, {});
  };
  return (
    <View>
      <FormattedMessage
        options={messages.chargeCourses.options}
        scope={messages.chargeCourses.scope}
        style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
      />
      {courses?.length !== 0 && (
        <>
          {courses?.map((courses: any, index: number) => {
            return (
              <View
                key={`${courses?.id}-${index}`}
                style={{
                  paddingHorizontal: theme.space.m,
                  paddingVertical: theme.space.xxs,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <CustomText
                  style={{
                    flex: 1,
                  }}>{`${courses?.course_title} | ${courses?.title}`}</CustomText>
                <CustomText>{`${currency?.prefix}${parseInt(courses.price)}${
                  currency?.suffix
                }`}</CustomText>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    style={{ paddingHorizontal: theme.space.s }}
                    onPress={() => {
                      dispatch(deleteSelectedCourseCategoryAction(index));
                    }}>
                    <FontAwesome
                      name={'minus-circle'}
                      size={25}
                      style={{ color: 'red' }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </>
      )}
      <TouchableOpacity
        onPress={navigateToCourses}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomColor: 'grey',
          borderBottomWidth: 1,
          padding: 10,
        }}>
        <>
          {courses?.length === 0 ? (
            <FormattedMessage
              options={messages.addCourse.options}
              scope={messages.addCourse.scope}
              style={{}}
            />
          ) : (
            <FormattedMessage
              options={messages.addNewCourse.options}
              scope={messages.addNewCourse.scope}
              style={{}}
            />
          )}
          <AntDesign size={25} color={'black'} name={'pluscircleo'}></AntDesign>
        </>
      </TouchableOpacity>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({}));

export default CoursesChargePicker;
export interface IServiceChargePickerComponentProps {
  client?: any;
}
