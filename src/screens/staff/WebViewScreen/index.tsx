import React from 'react';
import { WebView } from 'react-native-webview';

const WebViewScreen: React.FC<IWebViewScreenProps> = ({ route }) => {
  const { link } = route.params;
  console.log(link, 'LINK');
  return (
    <WebView style={{ width: '100%', height: '100%' }} source={{ uri: link }} />
  );
};
export interface IWebViewScreenProps {
  route: {
    params: {
      link: string;
    };
  };
}
export default WebViewScreen;
