import { useDispatch, useSelector } from 'react-redux';
import { SegmentedButtons } from 'react-native-paper';
import Actions from '../../../providers/actions';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import React from 'react';

const makeStyles = makeStyleSheet((theme) => ({
  toggle: {
    flex: 1,
    marginHorizontal: 12,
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

function CameraToggle() {
  const styles = makeStyles();
  const active = useSelector((state) => !!state.media.local.video);
  const switching = useSelector((state) => state.media.switching);
  const dispatch = useDispatch();

  return (
    <SegmentedButtons
      style={styles.toggle}
      value={active}
      exclusive
      onValueChange={() => {
        if (active) {
          dispatch(Actions.Media.releaseLocalVideo());
        } else {
          dispatch(Actions.Media.getLocalVideo());
        }
      }}
      buttons={[
        {
          value: false,
          icon: 'video-off',
          style: active ? styles.button : styles.activeButton,
        },
        {
          value: true,
          icon: 'video',
          style: active ? styles.activeButton : styles.button,
        },
      ]}
      disabled={switching}
    />
  );
}

export default CameraToggle;
