import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';
import { Dimensions } from 'react-native';

const windowHeight = Dimensions.get('window').height;

const HelperCenterScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />

      <WebView
        source={{
          uri: 'https://clinicsoftware.com/privacy-policy-clinicsoftware-com-crm-ios-and-android-apps',
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: windowHeight * 0.05,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
  },
  icon: {
    color: 'black',
    fontSize: 35,
  },
});

export default HelperCenterScreen;
