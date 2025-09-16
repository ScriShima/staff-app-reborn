import React from 'react';
import { WebView } from 'react-native-webview';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';

const windowHeight = Dimensions.get('window').height;

export default function TermsScreen({
  route,
}: {
  route: { params: { link: string } };
}) {
  const navigation = useNavigation();
  const theme = useTheme();
  const { link } = route.params || {};

  function handleBack() {
    navigation.goBack();
  }

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity
        style={{
          position: 'absolute',
          zIndex: 1,
          top: 10,
          left: 10,
          padding: theme.space.s,
          borderRadius: 100,
          backgroundColor: theme.colors.background,
        }}
        onPress={handleBack}>
        <IconComponent
          name="x"
          iconSet="Feather"
          color={theme.colors.textColor}
          size={35}
        />
      </TouchableOpacity>

      <WebView source={{ uri: link }} />
    </View>
  );
}
