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
import { getCoursesListActions } from 'containers/CoursesList/slice/actions';
import {
  selectCoursesList,
  selectLoadingCoursesList,
} from 'containers/CoursesList/slice/selectors';
import useTheme from 'hooks/useTheme';
import CourseComponent from 'components/CourseComponent';
import CustomText from 'components/CustomText';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { goBack } from 'utils/rootNavigation';

const CoursesScreen = () => {
  useCoursesListSlice();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const loading = useSelector(selectLoadingCoursesList);
  const theme = useTheme();
  const courses = useSelector(selectCoursesList);

  const selectCourseModule = (id: any, title: any) => {
    navigation.navigate(SCREENS.MODULE_COURSE, {
      courses_category_id: id,
      course_title: title,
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
                  onPress={() => selectCourseModule(course.id, course.title)}
                  style={{
                    borderBottomWidth: 1,
                    borderBottomColor: 'grey',
                    height: 80,
                    justifyContent: 'center',
                    paddingHorizontal: 10,
                  }}>
                  <CustomText style={{ fontWeight: '500', fontSize: 18 }}>
                    {course.title}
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

export default CoursesScreen;
