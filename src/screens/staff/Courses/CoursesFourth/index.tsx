import React from 'react'
import { View, FlatList } from 'react-native'
import { Container, ListItem, Text } from 'native-base'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { MobileAPI, NavigationService } from 'Services'
import { Header, Loader } from 'Components'

class CoursesFourth extends React.Component {
  state = {
    courses: '',
    isLoading: true,
    course_id: this.props.navigation.getParam('course_id'),
    module_id: this.props.navigation.getParam('module_id'),
    category_id: this.props.navigation.getParam('category_id'),
    currency: '',
  }

  getData = async () => {
    try {
      let curr = await AsyncStorage.getItem('@currency_prefix');

      const { data } = await MobileAPI.getInstance().runAction(
        'get_staff_courses',
        {

          course_id: this.state.course_id,
          module_id: this.state.module_id,
          category_id: this.state.category_id,
        }
      );

      this.setState({ currency: curr, courses: data, isLoading: false });
    } catch (err) {
      console.error(err);
    }
  };

  async componentDidMount() {
    await this.getData();
  }

  render() {
    const { courses, isLoading, currency } = this.state;
    return (
      <Container>
        <Header title='Select Package' />

        <Loader isLoading={isLoading}>
          <FlatList
            data={courses}
            keyExtractor={({ id }) => id}
            renderItem={({ item }) => (
              <ListItem
                style={{ width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'center' }}
                onPress={() =>
                  NavigationService.navigate('OrderC', {
                    num_payments: this.props.navigation.getParam(
                      'num_payments'
                    ),
                    course: item,
                  })
                }
              >
                <Text style={{ fontSize: 16, width: '80%' }}>{item.title}</Text>
                <View style={{ flexDirection: 'row', alignSelf: 'flex-end' }}>
                  <Text style={{ textAlign: 'center' }}>
                    {currency} {parseFloat(item.price).toFixed(0)}
                  </Text>
                </View>
              </ListItem>
            )}
          />
        </Loader>
      </Container>
    );
  }
}

export default CoursesFourth;
