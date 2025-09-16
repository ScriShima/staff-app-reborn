import React, { useState } from 'react';
import { translate } from 'i18n';
import messages from '../../../messages';
import { Dimensions, Platform, TextInput, View, Text } from 'react-native';
import styles from './Style';
import { request } from 'utils';
import AppStyle from 'theme/AppStyle';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { ActionButton } from 'components/ActionButton';
import { RoundButton } from 'components/RoundButton';
import CustomText from 'components/CustomText';

function EditReminderMessage({ route }: any) {
  const navigation = useNavigation();
  const theme = useTheme();
  const { client_ID, message: messageProp } = route.params || {};
  const [message, setMessage] = useState(messageProp);

  const sendMessage = async () => {
    if (message === '') {
      Toast.show({
        text1: 'Please write a message',
        visibilityTime: 3000,
      });
      return;
    }

    let email = `{"subject": "${translate(
      messages.reminderSubject.scope,
      messages.reminderSubject.options,
    )}", "message": "${message}"}`;

    await request.runAction('send_sms_notification', {
      client_ID: client_ID,
      message: message,
    });

    Toast.show({
      text1: translate(messages.msgSent.scope, messages.msgSent.options),
      visibilityTime: 5000,
    });

    navigation.goBack();
  };

  return (
    <View style={{ marginHorizontal: theme.space.s }}>
      <CustomText style={styles.logoText}>Confirmation Message</CustomText>
      <View style={[styles.input, { marginBottom: 15 }]}>
        <TextInput
          style={[
            {
              paddingHorizontal: theme.space.s,
              color: theme.colors.textColor,
              borderWidth: 1,
              borderColor: theme.colors.textColor,
              borderRadius: theme.space.s,
            },
            Platform.OS === 'ios' && { minHeight: 20 * 10 },
          ]}
          onChangeText={setMessage}
          value={message}
          multiline={true}
          numberOfLines={Platform.OS === 'ios' ? undefined : 8}
          placeholderTextColor={theme.colors.contrast}
          placeholder={'Type here'}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',
          justifyContent: 'space-around',
        }}>
        <RoundButton
          saveButton
          style={{
            borderRadius: 5,
            padding: 10,
            elevation: 2,
            marginHorizontal: 10,
            width: 100,
            backgroundColor: theme.colors.primary,
          }}
          title="Send"
          onPress={sendMessage}
        />
        <RoundButton
          saveButton
          style={{
            borderRadius: 5,
            padding: 10,
            elevation: 2,
            marginHorizontal: 10,
            width: 100,
            backgroundColor: theme.colors.primary,
          }}
          title="Cancel"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
}

export default EditReminderMessage;
