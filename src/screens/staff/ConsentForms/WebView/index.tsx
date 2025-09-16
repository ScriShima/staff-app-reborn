import React, { useEffect, useState } from 'react';
import { View, Dimensions, TouchableOpacity, SafeAreaView } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation } from '@react-navigation/native';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';

// const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const ConsentForm = ({ route, url, handleSuccess }: ConsentFormScreenProps) => {
  const [hasRedirected, setHasRedirected] = useState(false);
  const navigation = useNavigation();
  const theme = useTheme();

  const { onSuccess, uri, redirectUri } = route?.params || {};
  const [localUri, setLocalUri] = useState(uri || url);

  useEffect(() => {
    setHasRedirected(false);
  }, []);

  const handleWebViewNavigationStateChange = (navState: any) => {
    const { url } = navState;
    if (!url) return;

    // handleWebViewNavigationStateChange will fire twice, so setting hasRedirected to true will prevent calling back twice
    if (
      url ===
        'https://appointments.clinicsoftware.com/demo2/my-account/available_consent_forms' &&
      !hasRedirected
    ) {
      setHasRedirected(true);
      if (redirectUri) setLocalUri(redirectUri);
      if (onSuccess) {
        onSuccess();
      } else {
        handleSuccess();
      }
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          width: '100%',
          height: windowHeight * 0.05,
        }}>
        <TouchableOpacity
          style={{
            paddingHorizontal: theme.space.s,
            alignItems: 'flex-end',
          }}
          onPress={() => {
            // dispatch(getClientActivityAction({ id: client.id }));

            navigation.goBack();
          }}>
          <IconComponent name="x" iconSet="Feather" size={35} color={'red'} />
        </TouchableOpacity>
      </View>
      {(!!uri || url) && (
        <WebView
          useWebkit
          allowInlineMediaPlayback={true}
          geolocationEnabled={true}
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled={true}
          originWhitelist={['*']}
          source={{ uri: localUri }}
          userAgent="clinicsoftware-ios-mode"
          onNavigationStateChange={handleWebViewNavigationStateChange}
        />
      )}
    </SafeAreaView>
  );
};

type ConsentFormScreenProps = {
  route: {
    params: {
      uri: string;
      onSuccess: () => void;
      redirectUri: string;
    };
  };
  url: string;
  handleSuccess: () => void;
};

export default ConsentForm;
