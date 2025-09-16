import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import Utils from '../../../providers/actions/utils';
import Actions from '../../../providers/actions';

import UIMatrix from './UIMatrix';
import UIPinned from './UIPinned';
import MeetingBar from './MeetingBar';
import useTheme from 'hooks/useTheme';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { SCREENS } from 'navigators/constants';

const makeStyles = makeStyleSheet((theme) => ({
  root: {
    flex: 1,
    backgroundColor: theme.videoMeetingVars.meeting.background,
  },
  meetingUI: {
    flex: 1,
  },
}));

function MeetingManager() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const joined = useSelector((state) => state.media.joined);
  const ended = useSelector((state) => state.meeting.ended);

  useEffect(() => {
    if (ended) {
      navigation.goBack();

      navigation.navigate(SCREENS.MODAL_OK as never, {
        onCancelCallback: () => {
          navigation.goBack();
          navigation.goBack();
          navigation.goBack();
        },
        title: 'Thank you for the meeting! It is over.',
      });
    } else if (!joined) {
      navigation.goBack();
    } else {
      dispatch(Actions.Media.joinMeeting());
    }
  }, [joined, ended]);

  return null;
}

function MeetingUI() {
  const orientation = Utils.useOrientation();
  const ui = useSelector((state) => state.media.settings.ui);
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.videoMeetingVars.meeting.background}
      />
      <SafeAreaView
        style={{ flex: 1 }}
        edges={orientation === 'PORTRAIT' ? ['top', 'left', 'right'] : ['top']}>
        <View style={styles.meetingUI}>
          {ui === 'matrix' && <UIMatrix />}
          {ui === 'pinned' && <UIPinned />}
        </View>
        <MeetingBar />
      </SafeAreaView>
    </View>
  );
}

function MeetingScreen() {
  return (
    <>
      <MeetingUI />
      <MeetingManager />
    </>
  );
}

export default MeetingScreen;
