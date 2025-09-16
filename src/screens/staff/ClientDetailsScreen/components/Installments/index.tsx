import React from 'react';
import { Text, View, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { selectClientInstallments } from 'containers/CurrentClient/slice/selectors';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import CourseComponent from 'components/CourseComponent';

const InstallmentsTab: React.FC<IActivityTabProps> = (props) => {
  const installments = useSelector(selectClientInstallments);
  const styles = makeStyle();

  return (
    <View style={styles.container}>
      <Text style={styles.headline}>Track Sessions</Text>
      <FlatList
        data={installments?.installments}
        renderItem={({ item }) => {
          return (
            <View>
              <Text style={styles.courseTitle}>{item?.title}</Text>
              {item?.courses?.map((course: any) => {
                return <CourseComponent course={course} />;
              })}
            </View>
          );
        }}
      />
    </View>
  );
};
const makeStyle = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.xs,
  },
  headline: {
    color: theme.colors.textColor,
    fontWeight: '600',
    borderBottomColor: 'grey',
    borderBottomWidth: 1,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.space.s,
  },

  courseTitle: {
    color: theme.colors.textColor,
    fontSize: theme.fontSizes.medium,
    fontWeight: '600',
  },
}));
export interface IActivityTabProps {}
export default InstallmentsTab;
