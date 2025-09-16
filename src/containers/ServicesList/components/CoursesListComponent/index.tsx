import React from 'react';
import { Alert, FlatList } from 'react-native';
import ServiceComponent from '../Service';
import CoursesComponent from './CoursesComponent';

const CoursesListComponent: React.FC<ICoursesListComponentProps> = ({
  coursesList,
}) => {
  return (
    <>
      {/* <JSONTree hideRoot data={{ servicesList, loading, error }} /> */}
      {coursesList && coursesList.length > 0 && (
        <FlatList
          data={coursesList}
          keyExtractor={(item, index) => item + index}
          renderItem={({ item }) => (
            <>
              <CoursesComponent
                title={item.title}
                duration={`${item.duration} min`}
                price={parseInt(item.price)}
                onServiceSelected={() => {}}
              />
            </>
          )}
        />
      )}
    </>
  );
};
export interface ICoursesListComponentProps {
  coursesList: Array<any>;
}
export default CoursesListComponent;
