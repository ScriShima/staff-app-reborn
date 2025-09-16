import React from 'react'
import { View, FlatList } from 'react-native'
import { Container, ListItem, Body, Right, Text, Button } from 'native-base'
import { MobileAPI } from 'Services'
import { Header, FooterButton, Loader } from 'Components'
import moment from 'moment'
import GlobalStyle, { palette } from 'Theme'
import Navigation from 'Services/Navigation'
import { withNavigation } from 'react-navigation'
import { SafeAreaView } from 'react-native'
import { translate } from 'i18n'
import messages from './messages'

class ReferralSources extends React.Component {
  state = { sources: '', isLoading: true }

  getData = async () => {
    try {
      const { data } = await MobileAPI.getInstance().runAction('get_staff_marketing_sources')
      this.setState({ sources: data, isLoading: false })
    } catch (err) {
      console.error(err)
    }
  }

  async componentDidMount() {
    const { navigation } = this.props;
    this.focusListener = navigation.addListener('didFocus', async () => {
      await this.getData()
    })
  }

  componentWillUnmount() {
    this.focusListener.remove()
  }

  handleAdd() {
    Navigation.navigate('ReferralSourcesAdd')
  }

  handleEdit(item) {
    Navigation.navigate('ReferralSourcesEdit', { source: item })
  }

  getStaff(staff_id) {
    if (staff_id === '1') {
      return translate(messages.support.scope, messages.support.options)
    }
  }

  render() {
    return (
      <Container>
        <Header title={translate(messages.marketingSources.scope, messages.marketingSources.options)} />
        <Loader isLoading={this.state.isLoading}>
          <FlatList
            data={this.state.sources}
            keyExtractor={({ id }) => id}
            renderItem={({ item }) => (
              <ListItem>
                <Body>
                  <Text note style={{ color: palette.text.highlightedColor }}>
                    {item.is_active === '1' ? translate(
                      messages.active.scope,
                      messages.active.options
                    ) : translate(
                      messages.notActive.scope,
                      messages.notActive.options
                    )}
                  </Text>
                  <Text>{item.name}</Text>
                  <Text note>
                   {translate(
                     messages.added.scope,
                     messages.added.options
                   )} {moment(item.date_added).format('lll')} {'\n'}by {item.staff_name}
                  </Text>
                </Body>
                <Right>
                  <View style={{ flexDirection: 'row', alignSelf: 'flex-end' }}>
                    <Button
                      small
                      style={[
                        GlobalStyle.roundCorners,
                        { backgroundColor: palette.primary },
                      ]}
                      onPress={() => this.handleEdit(item)}
                    >
                      <Text>{translate(
                        messages.edit.scope,
                        messages.edit.options
                      )}</Text>
                    </Button>
                  </View>
                </Right>
              </ListItem>
            )}
          />
          <SafeAreaView>
            <FooterButton
              primaryTitle={translate(
                messages.addMarketingSource.scope,
                messages.addMarketingSource.options
              )}
              primaryOnPress={this.handleAdd}
            />
          </SafeAreaView>
        </Loader>
      </Container>
    )
  }
}

export default withNavigation(ReferralSources)