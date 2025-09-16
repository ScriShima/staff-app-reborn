import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

import { translate } from 'i18n';
import messages from '../../../messages';
import useTheme from 'hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { RoundButton } from 'components/RoundButton';
import { SCREENS } from 'navigators/constants';

export const EmptyItemsList = ({ client }) => {
  const theme = useTheme();
  const navigation = useNavigation();

  const navigateToSelectItem = () => {
    if (!client || client === '') {
      Toast.show({
        text1: 'Please Select a Client',
        visibilityTime: 2000,
        type: 'error',
      });
      return;
    }

    navigation.navigate(SCREENS.SELECT_ITEM, {});
  };

  return (
    <View style={[styles.sectionContainer, styles.emptyContainer]}>
      <Text style={styles.emptyItemsTitle}>
        {translate(messages.empty.scope, messages.empty.options)}
      </Text>

      {/* <Button
        content={translate(
          messages.addItem.scope,
          messages.addItem.options
        )}
        onPress={navigateToSelectItem} /> */}

      <RoundButton
        saveButton
        style={{
          borderRadius: 4,
          width: '75%',
          alignSelf: 'center',
          backgroundColor: theme.colors.primary,
        }}
        textColor={theme.colors.background}
        title={translate(messages.addItem.scope, messages.addItem.options)}
        onPress={navigateToSelectItem}></RoundButton>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: { paddingHorizontal: 12, marginTop: 20 },

  emptyItemsTitle: {
    fontSize: 20,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
});

export default EmptyItemsList;
