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

function NameInput() {
  const name = useSelector((state) => state.user?.name);
  const error = useSelector((state) => state.user?.errors.name);
  const dispatch = useDispatch();
  const styles = makeStyles();
  const theme = useTheme();

  return (
    <View style={styles.textInputWrapper}>
      <TextInput
        style={styles.textInput}
        label="Type your name"
        mode="flat"
        onChangeText={async (text) => {
          const value = text || '';
          dispatch({ type: 'user-name', value });
          try {
            await AsyncStorage.setItem('name', value);
          } catch (e) {
            console.error('could not save user name to async storage');
          }
        }}
        value={name}
        error={!!error}
        activeUnderlineColor={theme.videoMeetingVars.primary}
        textColor={theme.videoMeetingVars.textPrimary}
      />
      <HelperText type={error ? 'error' : 'info'} style={styles.helperText}>
        {error || 'Your display name, to be seen by others'}
      </HelperText>
    </View>
  );
}

export default NameInput;
