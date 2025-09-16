import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import Actions from '../../../../providers/actions';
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
    backgroundColor: '#171717',
    color: theme.colors.secondary,
  },
  helperText: {
    color: theme.colors.textColor,
  },
}));

function MessageInput() {
  const styles = makeStyles();
  const theme = useTheme();

  const [text, setText] = useState('');
  const error = useSelector((state) => state.user.errors.name);
  const dispatch = useDispatch();

  const send = () => {
    if (!text || text === '') {
      return;
    }
    dispatch(Actions.IO.sendMessage({ content: text }));
    setText('');
  };

  return (
    <View style={styles.textInputWrapper}>
      <TextInput
        style={styles.textInput}
        label="Type a message"
        mode="flat"
        size="small"
        onChangeText={async (text) => {
          const value = text || '';
          setText(value);
        }}
        value={text}
        error={!!error}
        activeUnderlineColor={theme.colors.primary}
        textColor={theme.colors.textColor}
        right={<TextInput.Icon icon="send" onPress={send} />}
      />
    </View>
  );
}

export default MessageInput;
