import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';
import Clipboard from '@react-native-clipboard/clipboard';
import { useDispatch, useSelector } from 'react-redux';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import React from 'react';
import useTheme from 'hooks/useTheme';
import config from '../../../providers/actions/config';
import Utils from '../../../providers/actions/utils';

const makeStyles = makeStyleSheet((theme) => ({
  textInputWrapper: {
    paddingTop: 32,
    width: '100%',
    alignItems: 'center',
  },
  textInput: {
    width: '100%',
    backgroundColor: theme.videoMeetingVars.secondary,
    color: theme.videoMeetingVars.secondary,
  },
  helperText: {
    color: theme.videoMeetingVars.textSecondary,
  },
}));

function MeetingURL() {
  const key = useSelector((state) => state.meeting.key);
  const dispatch = useDispatch();

  const url = `${config.url}/meeting/${key}`;
  const styles = makeStyles();
  const theme = useTheme();

  return (
    <View style={styles.textInputWrapper}>
      <TextInput
        style={styles.textInput}
        label="Meeting URL"
        mode="flat"
        value={url}
        activeUnderlineColor={theme.videoMeetingVars.primary}
        textColor={theme.videoMeetingVars.textPrimary}
        selectTextOnFocus
        onFocus={async () => {
          try {
            Clipboard.setString(url);
          } catch (x) {
            console.log('could not copy url to clipboard');
          }
        }}
      />
      <HelperText type="info" style={styles.helperText}>
        Copy the meeting URL to your clipboard
      </HelperText>
      <TouchableOpacity></TouchableOpacity>
    </View>
  );
}

export default MeetingURL;
