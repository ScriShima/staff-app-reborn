import React from 'react';
import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';

function MeetingKeyInput() {
  const key = useSelector((state) => state.meeting.key);
  const error = useSelector((state) => state.meeting.errors.key);
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <View style={styles.textInputWrapper}>
      <TextInput
        disabled
        style={styles.textInput}
        label="Your meeting key"
        mode="flat"
        size="small"
        value={key}
        error={!!error}
        activeUnderlineColor={theme.colors.text?.primary}
        textColor={theme.colors.text?.primary}
      />
    </View>
  );
}
const makeStyles = makeStyleSheet((theme) => ({
  buttonWrapper: {
    paddingTop: 16,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    width: '100%',
    maxWidth: 480,
    // borderColor: theme.videoMeetingVars.primary,
  },
  textInputWrapper: {
    paddingTop: 32,
    width: '100%',
    alignItems: 'center',
  },
  textInput: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: theme.colors.backgroundDarker,
  },
  helperText: {
    color: theme.colors.text?.primary,
  },
}));

export default MeetingKeyInput;
