import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Utils from '../../../providers/actions/utils';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import React from 'react';
import useTheme from 'hooks/useTheme';

const makeStyles = makeStyleSheet((theme) => ({
  textInputWrapper: {
    paddingTop: 16,
    paddingBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  textInput: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: theme.videoMeetingVars.secondary,
    color: theme.videoMeetingVars.secondary,
  },
  helperText: {
    color: theme.videoMeetingVars.textSecondary,
  },
}));

function EmailInput() {
  const email = useSelector((state) => state.user.email);
  const error = useSelector((state) => state.user.errors.email);
  const dispatch = useDispatch();
  const styles = makeStyles();
  const theme = useTheme();

  return (
    <View style={styles.textInputWrapper}>
      <TextInput
        style={styles.textInput}
        label="Type your email"
        mode="flat"
        onChangeText={async (text) => {
          dispatch({ type: 'user-email', value: text });
          try {
            await AsyncStorage.setItem('email', text);
          } catch (e) {
            console.error('could not save user email to async storage');
          }
        }}
        value={email}
        error={!!error}
        activeUnderlineColor={theme.videoMeetingVars.primary}
        textColor={theme.videoMeetingVars.textPrimary}
      />
      <HelperText type={error ? 'error' : 'info'} style={styles.helperText}>
        {error || "Your Gravatar email, others won't see it"}
      </HelperText>
    </View>
  );
}

export default EmailInput;
