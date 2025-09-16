import CustomText from 'components/CustomText';
import useTheme from 'hooks/useTheme';
import React from 'react';
import {
  ColorValue,
  StyleSheet,
  TouchableNativeFeedbackProps,
  View,
  TouchableNativeFeedback,
  StyleProp,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { makeStyleSheet } from 'theme/makeStyleSheet';
// import {  } from 'react-native-gesture-handler';

export interface IRoundButtonProps extends TouchableNativeFeedbackProps {
  onPress?: () => void;
  textColor?: ColorValue;
  title?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  saveButton?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  loading?: boolean;
}

const RoundButton: React.FC<IRoundButtonProps> = ({
  onPress,
  textColor,
  textStyle,
  title,
  style,
  disabled,
  saveButton,
  containerStyle,
  children,
  loading,
}) => {
  const theme = useTheme();
  const styles = makeStyles();
  return (
    <TouchableOpacity
      style={containerStyle}
      disabled={loading || disabled}
      onPress={onPress}>
      <View
        style={[
          styles.container,
          saveButton && styles.saveButton,
          style,
          disabled && { backgroundColor: theme.colors.contrast },
        ]}>
        {!loading ? (
          <CustomText
            style={[
              styles.textStyle,
              textStyle,
              saveButton && styles.saveButtonText,
              !!textColor && { color: textColor },
            ]}>
            {title}
          </CustomText>
        ) : (
          <ActivityIndicator style={{ alignSelf: 'center' }} />
        )}

        {children}
      </View>
    </TouchableOpacity>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    borderRadius: theme.space.xxs,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.textColor,
  },
  textStyle: {
    alignSelf: 'center',
    paddingHorizontal: theme.space.s,
    paddingVertical: theme.space.xxs,
    fontWeight: 'bold',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
  },
  saveButtonText: {
    color: '#FFFFFF',
  },
}));

export { RoundButton };
