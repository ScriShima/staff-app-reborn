import React from 'react'
import { Container, Content, Text, View, ListItem, Body, Right, Button } from 'native-base'
import Style from './Style'
import { FlatList, SafeAreaView } from 'react-native'
import NavigationService from 'Services/Navigation'
import Styles from './Style';
import MobileAPI from 'Services/MobileAPI'
import { Header, FooterButton, Loader } from 'Components'
import GlobalStyle, { palette } from 'Theme'
import { withNavigation } from 'react-navigation'
import { translate } from 'i18n'
import messages from '../messages'

class TaxesAPI extends React.Component {
  state = { taxes: '', isLoading: true,}

  async componentDidMount() {
    const { navigation } = this.props;
    this.focusListener = navigation.addListener('didFocus', async () => await this.getData())
  }

  componentWillUnmount() {
    this.focusListener.remove()
  }

  async getData() {
    const { data } = await MobileAPI.getInstance().runAction('get_staff_tax_rates')
    this.setState({ taxes: data, isLoading: false })
  }

  render() {
    return (
      <Container>
        <Header title={translate(messages.ProductTax.scope, messages.ProductTax.options)}/>
        <Loader isLoading={this.state.isLoading}>
          <Content contentContainerStyle={Style.layoutDefault}>
            <View style={[false]}>
              <FlatList
                data={this.state.taxes}
                renderItem={({ item }) => (
                  <ListItem key={item.id}>
                    <View style={Styles.dayWithMonth}>
                      <Text style={Styles.smallCenteredText}>{translate(messages.Value.scope, messages.Value.options)}</Text>
                      <Text style={Styles.bigCenteredBoldText}>
                        {parseFloat(item.value).toFixed(2)}
                      </Text>
                    </View>
                    <Body>
                      <View style={Styles.bookingDetails}>
                        <View style={{ flexDirection: 'row' }}>
                          <Text note>{translate(messages.Name.scope, messages.Name.options)}</Text>
                        </View>
                        <Text>{item.name}</Text>
                      </View>
                    </Body>
                    <Right>
                      <View style={{flexDirection: 'row', alignSelf: 'flex-end', width: 70}}>
                        <Button
                          small
                          style={[GlobalStyle.roundCorners, { backgroundColor: palette.primary }]}
                          onPress={() => NavigationService.navigate('TaxesAPIEdit', {tax: item})}
                        >
                          <Text style={{ fontSize: 15 }}>{translate(messages.Edit.scope, messages.Edit.options)}</Text>
                        </Button>
                      </View>
                    </Right>
                  </ListItem>
                )}
              />
            </View>
          </Content>
          <SafeAreaView>
            <FooterButton
              primaryTitle={translate(messages.AddTax.scope, messages.AddTax.options)}
              primaryOnPress={() => NavigationService.navigate('TaxesAPIAdd')}
            />
          </SafeAreaView>
        </Loader>
      </Container>
    )
  }
}

export default withNavigation(TaxesAPI)