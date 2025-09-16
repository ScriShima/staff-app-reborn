import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Linking, StyleSheet, View } from 'react-native';

import useTheme from 'hooks/useTheme';
import { translate } from 'i18n';
import messages from './messages';
import { useNavigation } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const makeStyles = makeStyleSheet((theme) => ({
  root: {
    paddingTop: 32,
    paddingBottom: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonWrapper: {
    width: '100%',
  },
  button: {
    width: '100%',
    alignSelf: 'center',
    padding: theme.space.xs,
  },
}));

function GoToButton({ disabled }: { disabled?: boolean }) {
  const key = useSelector((state) => state.meeting.key);

  const navigation = useNavigation();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const theme = useTheme();

  return (
    <View style={styles.root}>
      <View style={styles.buttonWrapper}>
        <RoundButton
          saveButton
          title={translate(
            messages.goToMeeting.scope,
            messages.goToMeeting.options,
          )}
          disabled={disabled}
          style={styles.button}
          onPress={() => {
            Linking.openURL(
              'https://meeting.clinicsoftware.com/meeting/' + key,
            );
            // dispatch({ type: 'meeting-errors-clear' });
            // if (isEmpty(key)) {
            //   dispatch({
            //     type: 'meeting-errors-key',
            //     error: 'Meeting key required',
            //   });
            //   return;
            // }
            // const regex = /^[a-zA-Z0-9-]+$/;
            // if (key.search(regex) === -1) {
            //   dispatch({
            //     type: 'meeting-errors-key',
            //     error: 'Only alphanumerical and dashes',
            //   });
            //   return;
            // }
            // if (key) {
            //   navigation.navigate(SCREENS.JOIN_SCREEN as never);
            // }
          }}></RoundButton>
      </View>
    </View>
  );
}

export default GoToButton;
