import React from 'react';
import { FlatList } from 'react-native';
import {
  Text,
  View,
  ListItem,
  Right,
  Button,
  Container,
  Body,
} from 'native-base';
import { MobileAPI } from 'Services';
import { Header, FooterButton, Loader } from 'components';
import GlobalStyle, { palette } from 'Theme';
import Styles from './Style';
import Navigation from 'Services/Navigation';
import { SafeAreaView } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import { withNavigation } from 'react-navigation';

class CancellationReasons extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      fees: '',
      loading: true,
    };
  }

  componentDidMount = async () => {
    const { navigation } = this.props;
    const { data } = await MobileAPI.getInstance().runAction(
      'get_booking_cancellation_fees',
    );
    this.setState({ fees: data, loading: false });
    this.focusListener = navigation.addListener('didFocus', async () => {
      const { data } = await MobileAPI.getInstance().runAction(
        'get_booking_cancellation_fees',
      );
      this.setState({ fees: data, loading: false });
    });
  };

  handleAdd() {
    Navigation.navigate('CancellationReasonsAdd');
  }

  handleEdit(item) {
    Navigation.navigate('CancellationReasonsEdit', { item });
  }

  render() {
    const { loading, fees } = this.state;

    return (
      <Container>
        <Header
          title={translate(
            messages.cancelFee.scope,
            messages.cancelFee.options,
          )}
        />
        <Loader isLoading={loading}>
          {!fees ||
            (fees.length < 1 && (
              <Text style={{ margin: 15 }}>
                No cancellation fees added. Please add a fee.
              </Text>
            ))}
          <FlatList
            data={fees}
            renderItem={({ item }) => (
              <ListItem key={item.id}>
                <View style={Styles.dayWithMonth}>
                  <Text style={Styles.bigCenteredBoldText}>
                    {parseFloat(item.value).toFixed(0)}
                  </Text>
                  <Text style={Styles.smallCenteredText}>{item.type}</Text>
                </View>
                <Body>
                  <View style={Styles.bookingDetails}>
                    <View style={{ flexDirection: 'row' }}>
                      <Text note>
                        {item.hours}{' '}
                        {translate(
                          messages.hours.scope,
                          messages.hours.options,
                        )}
                      </Text>
                    </View>
                    <Text style={{ width: '95%' }}>{item.name}</Text>
                  </View>
                </Body>
                <Right>
                  <View style={{ flexDirection: 'row', alignSelf: 'flex-end' }}>
                    <Button
                      small
                      style={[
                        GlobalStyle.roundCorners,
                        { backgroundColor: palette.primary },
                      ]}
                      onPress={() => this.handleEdit(item)}>
                      <Text style={{ fontSize: 12 }}>
                        {translate(messages.edit.scope, messages.edit.options)}
                      </Text>
                    </Button>
                  </View>
                </Right>
              </ListItem>
            )}
          />
          <SafeAreaView>
            <FooterButton
              primaryTitle={translate(
                messages.addCancelFee.scope,
                messages.addCancelFee.options,
              )}
              primaryOnPress={this.handleAdd}
            />
          </SafeAreaView>
        </Loader>
      </Container>
    );
  }
}

export default withNavigation(CancellationReasons);
