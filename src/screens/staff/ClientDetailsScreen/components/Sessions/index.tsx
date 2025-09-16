import CourseComponent from 'components/CourseComponent';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { selectClientSessions } from 'containers/CurrentClient/slice/selectors';
import useTheme from 'hooks/useTheme';
import React from 'react';
import { Text, View, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const SessionsTab: React.FC<IActivityTabProps> = (props) => {
  const sessions = useSelector(selectClientSessions);
  const styles = makeStyle();
  const theme = useTheme();

  return (
    <View style={{ marginBottom: theme.insets.bottom * 4 }}>
      <View style={[styles.container, { height: '40%' }]}>
        <Text style={styles.headline}>Track Sessions</Text>
        <FlatList
          data={sessions?.active_courses}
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
      <View style={[styles.container, { height: '60%' }]}>
        <Text style={styles.headline}>Track History</Text>
        <FlatList
          data={sessions?.courses_history}
          renderItem={({ item }) => {
            return <CourseComponent course={item} />;
          }}
        />
      </View>
    </View>
  );
};
const makeStyle = makeStyleSheet((theme) => ({
  container: {
    padding: theme.space.xs,
    height: '50%',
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
export default SessionsTab;
