import {
  View,
  Text,
  TextInput,
  ViewStyle,
  TextInputProps,
  Platform,
} from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import AppStyle from 'theme/AppStyle';

const DefaulTextInput = ({
  style,
  ...props
}: { style?: ViewStyle } & TextInputProps) => {
  const theme = useTheme();
  const inputStyle = style ? [AppStyle.multilineInput, style] : AppStyle.input;

  return (
    <TextInput
      style={[inputStyle, { color: theme.colors.textColor }]}
      placeholderTextColor={theme.colors.contrast}
      {...props}
    />
  );
};

export default DefaulTextInput;
