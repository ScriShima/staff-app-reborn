import React, { Component, useEffect } from 'react';
import { WebView } from 'react-native-webview';
import {
  PermissionsAndroid,
  Platform,
  SafeAreaView,
  TouchableOpacity,
  View,
} from 'react-native';
import { Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import useTheme from 'hooks/useTheme';

export default function ConsentForm({
  route,
}: {
  route: { params: { onSuccess: () => void; uri: string } };
}) {
  console.log('route', route);
  const { onSuccess, uri } = route.params;

  const navigation = useNavigation();
  const theme = useTheme();
  let hasRedirected = false;

  useEffect(() => {
    init();
  }, []);

  async function init() {
    // if (Platform.OS === 'android')
    //   await PermissionsAndroid.requestMultiple([
    //     PermissionsAndroid.PERMISSIONS.CAMERA,
    //     PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    //     PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    //     PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
    //   ]);
  }

  function handleWebViewNavigationStateChange(navState) {
    console.log(navState);
    const { url } = navState;
    if (!url) return;

    // handleWebViewNavigationStateChange will fire twice, so setting hasRedirected to true will prevent calling back twice
    if (
      url === 'https://devonline.4i.ro/demo/my-account/signed_consent_forms' &&
      !hasRedirected
    ) {
      hasRedirected = true;

      onSuccess();
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          backgroundColor: theme.colors.background,
          height: theme.dimensions.height * 0.05,
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather
            style={{ color: 'black', fontSize: 35 }}
            name={'x'}
            size={35}
          />
        </TouchableOpacity>
      </View>

      <WebView
        useWebkit
        allowInlineMediaPlayback={true}
        geolocationEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        javaScriptEnabled={true}
        originWhitelist={['*']}
        source={{ uri }}
        userAgent="CLINICSOFTWARE_APPLICATION_01482125809158029"
        onNavigationStateChange={handleWebViewNavigationStateChange}
      />
    </SafeAreaView>
  );
}
