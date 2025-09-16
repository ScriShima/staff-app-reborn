import React, { Component } from 'react';
import { Container, Icon, Header, Right, Button } from 'native-base';
import { WebView } from 'react-native-webview';
import { NavigationService } from 'Services';
import { PermissionsAndroid } from 'react-native';
import { Dimensions } from 'react-native';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

class RejuvWebView extends Component {
  hasRedirected = false;

  componentDidMount() {
    this.init();
    this.hasRedirected = false;
  }

  init = async () => {
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
    ]);
  };

  handleWebViewNavigationStateChange = (navState) => {
    const { url } = navState;
    if (!url) return;

    // handleWebViewNavigationStateChange will fire twice, so setting hasRedirected to true will prevent calling back twice
    if (
      url === 'https://devonline.4i.ro/demo/my-account/signed_consent_forms' &&
      !this.hasRedirected
    ) {
      this.hasRedirected = true;

      const onSuccess = this.props.navigation.getParam('onSuccess');
      onSuccess();
    }
  };

  render() {
    const uri = this.props.navigation.getParam('uri');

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

        <WebView
          useWebkit
          allowInlineMediaPlayback={true}
          geolocationEnabled={true}
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled={true}
          originWhitelist={['*']}
          source={{ uri }}
          userAgent="CLINICSOFTWARE_APPLICATION_01482125809158029"
          onNavigationStateChange={this.handleWebViewNavigationStateChange}
        />
      </Container>
    );
  }
}

export default RejuvWebView;
