import React from 'react'
import { FlatList } from 'react-native'
import { Container, ListItem, Text, Icon } from 'native-base'
import { MobileAPI, NavigationService } from 'Services'
import { Header, Loader } from 'Components'

class CoursesSecond extends React.Component {
  state = {
    courses: '',
    isLoading: true,
    course_id: this.props.navigation.getParam('course_id'),
  }

  getData = async () => {
    try {
      const { data } = await MobileAPI.getInstance().runAction(
        'get_staff_courses',
        {

          course_id: this.state.course_id,
        }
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
    const { courses, isLoading, course_id } = this.state;
    return (
      <Container>
        <Header title='Select Package Module' />

        <Loader isLoading={isLoading}>
          <FlatList
            data={courses}
            keyExtractor={({ id }) => id}
            renderItem={({ item }) => (
              <ListItem
                style={{ width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'center' }}
                onPress={() =>
                  NavigationService.navigate('CoursesThird', {
                    course: item,
                    num_payments: item.num_payments,
                    course_id: course_id,
                    module_id: item.id,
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

export default CoursesSecond;
