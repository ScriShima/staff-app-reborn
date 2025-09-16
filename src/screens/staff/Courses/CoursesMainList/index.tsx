import React from 'react';
import { TouchableOpacity, FlatList } from 'react-native';
import { Container, ListItem, Text, Icon } from 'native-base';
import { MobileAPI, NavigationService } from '@clinic/services';
import { Header, Loader } from '@clinic/components';

class CoursesMainList extends React.Component {
  state = {
    courses: '',
    isLoading: true,
  };

  getData = async () => {
    try {
      const { data } = await MobileAPI.getInstance().runAction(
        'get_staff_courses',
      );

      this.setState({ courses: data, isLoading: false });
    } catch (err) {
      console.error(err);
    }
  };

  async componentDidMount() {
    await this.getData();
  }

  render() {
    const { courses, isLoading } = this.state;
    return (
      <Container>
        <Header title='Select Package Directory'
          showNavRight={true} navRightContent={
            <TouchableOpacity onPress={() => NavigationService.navigate('CoursesDirectories')}
              style={{ width: '100%', height: 40, justifyContent: 'center' }}>
              <Text style={{ color: 'white', fontSize: 13, textAlign: 'center' }}>EDIT</Text>
            </TouchableOpacity>
          } />

        <Loader isLoading={isLoading}>
          <FlatList
            data={courses}
            keyExtractor={({ id }) => id}
            renderItem={({ item }) => (
              <ListItem
                style={{ width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'center' }}
                onPress={() =>
                  NavigationService.navigate('CoursesSecond', {
                    course_id: item.id,
                  })
                }
              >
                <Text style={{ fontSize: 16, width: '80%' }}>{item.title}</Text>
                <Icon name='keyboard-arrow-right' type='MaterialIcons' style={{ fontSize: 20 }} />
              </ListItem>
            )}
          />
        </Loader>
      </Container>
    );
  }
}

export default CoursesMainList;
