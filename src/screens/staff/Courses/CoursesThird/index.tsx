import React from 'react'
import { View, FlatList } from 'react-native'
import { Container, ListItem, Text, Icon } from 'native-base'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { MobileAPI, NavigationService } from 'Services'
import { Header, Loader } from 'Components'

class CoursesThird extends React.Component {
  state = {
    courses: '',
    isLoading: true,
    course_id: this.props.navigation.getParam('course_id'),
    module_id: this.props.navigation.getParam('module_id'),
    isFinalStep: false,
    currency: '',
  };

  getData = async () => {
    let curr = await AsyncStorage.getItem('@currency_prefix');

    try {
      const res = await MobileAPI.getInstance().runAction('get_staff_courses', {

        course_id: this.state.course_id,
        module_id: this.state.module_id,
      });

      if (!res.data[0].course_id) {
        this.setState({ isFinalStep: true })
      }

      // if (res.type === 'error') {
      //   NavigationService.navigate('OrderC', {
      //     num_payments: this.props.navigation.getParam('num_payments'),
      //     course: this.props.navigation.getParam('course'),
      //   });
      // }

      this.setState({ currency: curr, courses: res.data, isLoading: false });
    } catch (err) {
      console.error(err);
    }
  };

  async componentDidMount() {
    await this.getData();
  }

  render() {
    const { courses, isLoading, course_id, module_id, isFinalStep, currency } = this.state;
    return (
      <Container>
        <Header title={isFinalStep ? 'Select Package' : 'Select Package Category'} />

        <Loader isLoading={isLoading}>
          <FlatList
            data={courses}
            keyExtractor={({ id }) => id}
            renderItem={({ item }) => (
              <>
                {isFinalStep ?
                  <ListItem
                    style={{ width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'center' }}
                    onPress={() =>
                      NavigationService.navigate('OrderC', {
                        num_payments: this.props.navigation.getParam('num_payments'),
                        course: item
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
                  :
                  <ListItem
                    style={{ width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'center' }}
                    onPress={() =>
                      NavigationService.navigate('CoursesFourth', {
                        num_payments: this.props.navigation.getParam('num_payments'),
                        course_id: course_id,
                        module_id: module_id,
                        category_id: item.id,
                      })
                    }
                  >
                    <Text style={{ fontSize: 16, width: '80%' }}>{item.title}</Text>
                    <Icon name='keyboard-arrow-right' type='MaterialIcons' style={{ fontSize: 20 }} />
                  </ListItem>
                }
              </>
            )}
          />
        </Loader>
      </Container>
    );
  }
}

export default CoursesThird;
