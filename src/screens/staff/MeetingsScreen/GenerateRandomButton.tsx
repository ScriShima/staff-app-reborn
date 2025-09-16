import React from 'react';
import { useDispatch } from 'react-redux';
import { View } from 'react-native';
import { Button } from 'react-native-paper';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import useTheme from 'hooks/useTheme';

function GenerateRandomButton() {
  const dispatch = useDispatch();
  const styles = makeStyles();
  const theme = useTheme();

  return (
    <View style={styles.root}>
      <View style={styles.buttonWrapper}>
        <Button
          style={styles.button}
          textColor={theme.colors.text?.primary}
          icon="shuffle"
          mode="outlined"
          onPress={() => {
            dispatch({ type: 'meeting-key-random' });
          }}
          uppercase>
          Generate Random
        </Button>
      </View>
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
  },
}));

export default GenerateRandomButton;
