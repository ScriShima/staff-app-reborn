import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useCoursesListSlice from 'containers/CoursesList/slice';
import {
  addSelectedCourseCategoryAction,
  getCoursesListActions,
  getStaffModulesCoursesAction,
} from 'containers/CoursesList/slice/actions';
import {
  selectCoursesList,
  selectLoadingCoursesList,
  selectStaffModuleCourse,
  selectStaffModuleLoading,
} from 'containers/CoursesList/slice/selectors';
import useTheme from 'hooks/useTheme';
import CourseComponent from 'components/CourseComponent';
import CustomText from 'components/CustomText';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';

const CoursesCategory = ({
  route,
}: {
  route: {
    params: {
      courses_module_id: any;
      course_title: any;
    };
  };
}) => {
  useCoursesListSlice();
  const dispatch = useDispatch();
  const { courses_module_id, course_title } = route?.params;
  const navigation = useNavigation();
  const loading = useSelector(selectStaffModuleLoading);
  const theme = useTheme();
  const courses = useSelector(selectStaffModuleCourse);
  const currency = useSelector(selectCurrency);

  useEffect(() => {
    dispatch(getStaffModulesCoursesAction({ courses_module_id }));
  }, []);

  return (
    <>
      {loading ? (
        <View style={{ flex: 1 }}>
          <ActivityIndicator size={'large'} color={theme.colors.primary} />
        </View>
      ) : (
        <>
          {/* <JSONTree hideRoot data={{ courses }} /> */}
          <FlatList
            data={courses}
            keyExtractor={(course) => course?.id}
            renderItem={({ item: course }) => (
              <>
                <TouchableOpacity
                  onPress={() => {
                    dispatch(
                      addSelectedCourseCategoryAction({
                        ...course,
                        course_title,
                      }),
                    );
                    navigation.goBack();
                    navigation.goBack();
                    navigation.goBack();
                  }}
                  style={{
                    borderBottomWidth: 1,
                    borderBottomColor: 'grey',
                    height: 60,
                    marginHorizontal: 20,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: 10,
                    flexDirection: 'row',
                  }}>
                  <CustomText style={{ fontWeight: '500', fontSize: 18 }}>
                    {course.title}
                  </CustomText>
                  <CustomText style={{ fontWeight: '500', fontSize: 18 }}>
                    <CustomText>{`${currency?.prefix}${Number(
                      course.price,
                    ).toFixed(2)}${currency?.suffix}`}</CustomText>
                  </CustomText>
                </TouchableOpacity>
                {/* <CourseComponent
                    title={course?.title}
                    session_no={course?.session_no}
                    price={parseFloat(course?.course_installments_total).toFixed(
                      0,
                    )}
                    onCourseSelected={() => {
                      // onCourseSelected(course);
                    }}
                  /> */}
              </>
            )}
          />
        </>
      )}
    </>
  );
};

export default CoursesCategory;
