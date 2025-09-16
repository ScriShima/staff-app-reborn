import { useDispatch, useSelector } from 'react-redux';
import { SegmentedButtons } from 'react-native-paper';
import Actions from '../../../providers/actions';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import React from 'react';

const makeStyles = makeStyleSheet((theme) => ({
  toggle: {
    marginHorizontal: 12,
    flex: 1,
    borderColor: theme.videoMeetingVars.segmentedButtons.border,
  },
  activeButton: {
    backgroundColor: theme.videoMeetingVars.segmentedButtons.active,
    borderColor: theme.videoMeetingVars.segmentedButtons.border,
  },
  button: {
    backgroundColor: theme.videoMeetingVars.background,
    borderColor: theme.videoMeetingVars.segmentedButtons.border,
  },
}));

function MicrophoneToggle() {
  const active = useSelector((state) => !!state.media.local.audio);
  const switching = useSelector((state) => state.media.switching);
  const dispatch = useDispatch();
  const styles = makeStyles();

  return (
    <SegmentedButtons
      style={styles.toggle}
      value={active}
      exclusive
      onValueChange={() => {
        if (active) {
          dispatch(Actions.Media.releaseLocalAudio());
        } else {
          dispatch(Actions.Media.getLocalAudio());
        }
      }}
      buttons={[
        {
          value: false,
          icon: 'microphone-off',
          style: active ? styles.button : styles.activeButton,
        },
        {
          value: true,
          icon: 'microphone',
          style: active ? styles.activeButton : styles.button,
        },
      ]}
      disabled={switching}
    />
  );
}

export default MicrophoneToggle;
