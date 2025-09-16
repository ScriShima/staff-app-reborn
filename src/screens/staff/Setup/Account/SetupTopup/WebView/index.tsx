import React from 'react';
import { Container, Icon, Header, Right, Button } from 'native-base';
// import { Header } from '@clinic/components';
import { WebView } from 'react-native-webview';
import { NavigationService } from 'Services';
import { Dimensions } from 'react-native';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export default class extends React.Component {
  render() {
    return (
      <Container>
        <Header
          style={{ backgroundColor: '#fff', height: windowHeight * 0.05 }}
          androidStatusBarColor="#fff">
          <Right>
            <Button
              transparent
              onPress={() => NavigationService.back({ flag: 1 })}>
              <Icon
                name="x"
                type="Feather"
                style={{ color: 'black', fontSize: 35 }}
              />
            </Button>
          </Right>
        </Header>

        <WebView source={{ uri: this.props.navigation.getParam('link') }} />
      </Container>
    );
  }
}
