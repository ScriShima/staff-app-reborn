import React from 'react'
import { FlatList } from 'react-native'
import { Text, View, ListItem, Right, Button, Container, Body } from 'native-base'
import { MobileAPI } from 'Services'
import { Header, FooterButton, Loader } from 'Components'
import GlobalStyle, { palette } from 'Theme'
import Styles from './Style'
import Navigation from 'Services/Navigation'
import { SafeAreaView } from 'react-native'
import { translate } from 'i18n'
import messages from './messages'
import { withNavigation } from 'react-navigation'

class DiscountTypes extends React.Component {
  constructor(props) {
    super(props)
    this.state = { discounts: '', loading: true}
  }

  componentDidMount = async () => {
    const { navigation } = this.props
    const { data } = await MobileAPI.getInstance().runAction('get_staff_discount')
    let discList = [
      {
        "id": "default",
        "name": "Student Discount",
        "value": "10.00",
        "type": "percent"
      },
    ]
    discList = discList.concat(data)
    this.setState({ discounts: discList, loading: false })
    this.focusListener = navigation.addListener('didFocus', async () => {
      const { data } = await MobileAPI.getInstance().runAction('get_staff_discount')
      let discList = [
        {
          "id": "default",
          "name": "Student Discount",
          "value": "10.00",
          "type": "percent"
        },
      ]
      discList = discList.concat(data)
      this.setState({ discounts: discList, loading: false })
    })
  }

  handleAdd() {
    Navigation.navigate('DiscountAdd')
  }

  handleEdit(item) {
    Navigation.navigate('DiscountEdit', { item })
  }

  render() {
    return (
      <Container>
        <Header title={translate(messages.header.scope, messages.header.options)}/>
        <Loader isLoading={this.state.loading}>
          <FlatList
            data={this.state.discounts}
            renderItem={({ item }) => (
              <ListItem key={item.id}>
                <View style={Styles.dayWithMonth}>
                  <Text style={Styles.bigCenteredBoldText}>{parseFloat(item.value).toFixed(2)}</Text>
                  <Text style={Styles.smallCenteredText}>{item.type}</Text>
                </View>
                <Body>
                  <View style={Styles.bookingDetails}>
                    <Text style={{ width: '95%' }}>{item.name}</Text>
                  </View>
                </Body>
                <Right>
                  <View style={{ flexDirection: 'row', alignSelf: 'flex-end' }}>
                    <Button
                      small
                      style={[GlobalStyle.roundCorners, { backgroundColor: palette.primary }]}
                      onPress={() => this.handleEdit(item)}
                    >
                      <Text style={{ fontSize: 12 }}>{translate(messages.edit.scope, messages.edit.options)}</Text>
                    </Button>
                  </View>
                </Right>
              </ListItem>
            )}
          />
          <SafeAreaView>
            <FooterButton
              primaryTitle={translate(messages.addDiscount.scope, messages.addDiscount.options)}
              primaryOnPress={this.handleAdd}
            />
          </SafeAreaView>
        </Loader>
      </Container>
    )
  }
}

export default withNavigation(DiscountTypes)