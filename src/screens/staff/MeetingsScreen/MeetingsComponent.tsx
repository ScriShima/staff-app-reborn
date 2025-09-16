import React, { useEffect } from 'react';
import { Image, KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from 'react-native-paper';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import MeetingKeyInput from './MeetingKeyInput';
import GoToButton from './GoToButton';
import GenerateRandomButton from './GenerateRandomButton';
import { useDispatch, useSelector } from 'react-redux';
import Actions from '../../../providers/actions';
import messages from './messages';
import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';

function MeetingComponent() {
  const theme = useTheme();
  const styles = makeStyles();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const socketId = useSelector((state) => state.media.socketId);
  const device = useSelector((state) => state.media.device);

  // useEffect(() => {
  //   if (!socketId) {
  //     dispatch(Actions.IO.setupSocket());
  //   }
  // }, [socketId]);

  // useEffect(() => {
  //   if (socketId && !device) {
  //     dispatch(Actions.Media.setupMedia());
  //   }
  // }, [socketId, device]);
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      enabled
      keyboardVerticalOffset={64 + insets.top}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContainer}>
        {/* <View style={styles.logoWrapper}>
          <Image source={logo} style={styles.logo} />
        </View> */}
        <View style={styles.titleWrapper}>
          <FormattedMessage
            {...messages.ClinicSoftwareLiveMeetings}
            style={styles.text}
          />
        </View>
        {/* {config.demo && <DemoButton />} */}
        <MeetingKeyInput />

        <GoToButton />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    paddingHorizontal: 24,
    backgroundColor: theme.colors.background,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 24,
    backgroundColor: theme.colors.background,
  },
  logo: {
    width: 80,
    height: 80,
    objectFit: 'contain',
  },
  titleWrapper: {
    paddingTop: 24,
  },
  logoWrapper: {
    paddingTop: 24,
  },
  text: {
    color: theme.colors.textColor,
  },
}));

export default MeetingComponent;
