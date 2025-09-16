import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';
import React from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

const StripeWebViewModal = ({ uri, isModalOpen, closeModal, onMessage }) => {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <Modal visible={isModalOpen} transparent>
      <View style={{ flex: 1, marginTop: Math.max(insets.top + 8, 12) }}>
        <View
          style={{
            paddingVertical: 8,
            paddingHorizontal: 4,
            borderTopRightRadius: 12,
            borderTopLeftRadius: 12,
            backgroundColor: theme.colors.background,
          }}>
          <TouchableOpacity
            style={{
              paddingHorizontal: 12,
              paddingVertical: 8,
              alignItems: 'flex-start',
            }}
            onPress={closeModal}>
            <IconComponent
              name="arrow-left"
              iconSet="MaterialCommunityIcons"
              size={22}
              color={theme.colors.textColor}
            />
          </TouchableOpacity>
        </View>
        <WebView
          showsVerticalScrollIndicator={false}
          useWebKit
          allowsBackForwardNavigationGestures={false}
          sharedCookiesEnabled
          cacheEnabled={false}
          thirdPartyCookiesEnabled={true}
          onMessage={onMessage}
          source={{ uri }}
        />
      </View>
    </Modal>
  );
};

export { StripeWebViewModal };
