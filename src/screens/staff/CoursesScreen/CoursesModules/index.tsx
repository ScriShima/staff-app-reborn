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
  getCoursesListActions,
  getCoursesListModulesActions,
} from 'containers/CoursesList/slice/actions';
import {
  selectCoursesList,
  selectLoadingCoursesList,
  selectModuleCourse,
  selectModuleCourseLoading,
} from 'containers/CoursesList/slice/selectors';
import useTheme from 'hooks/useTheme';
import CourseComponent from 'components/CourseComponent';
import CustomText from 'components/CustomText';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';

const CourseModule = ({
  route,
}: {
  route: {
    params: {
      courses_category_id: any;
      course_title: any;
    };
  };
}) => {
  useCoursesListSlice();
  const { courses_category_id, course_title } = route?.params;
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const loading = useSelector(selectModuleCourseLoading);
  const theme = useTheme();
  const courses = useSelector(selectModuleCourse);
  console.log(courses, 'COURSES');
  console.log(courses_category_id);
  useEffect(() => {
    dispatch(getCoursesListModulesActions({ courses_category_id }));
  }, []);

  const selectCourseCategory = (id: any) => {
    navigation.navigate(SCREENS.COURSE_CATEGORY, {
      courses_module_id: id,
      course_title: course_title,
    });
  };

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
                  onPress={() => selectCourseCategory(course.id)}
                  style={{
                    borderBottomWidth: 1,
                    borderBottomColor: 'grey',
                    height: 60,
                    marginHorizontal: 20,
                    justifyContent: 'center',
                    paddingHorizontal: 10,
                  }}>
                  <CustomText style={{ fontWeight: '500', fontSize: 18 }}>
                    {course?.title}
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

export default CourseModule;
export interface ICoursesModulesComponentProps {
  courses_category_id: any;
}
