/**
 *
 * ControlledTextInput
 *
 */

import React, { useRef, useEffect } from 'react';
import { TextInput, TextInputProps, StyleProp, TextStyle } from 'react-native';
import { Control, Controller, FieldValues } from 'react-hook-form';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';

const ControlledTextInput: React.FC<IControlledTextInputProps> = (props) => {
  const {
    control,
    errorMessage,
    name,
    label,
    rounded,
    defaultValue,
    staticHolder,
    inputStyle,
    showLabel,
    placeHolder = '',
    alwaysFocused = false,
    ...inputProps
  } = props;

  const styles = makeStyles();
  const theme = useTheme();
  const textIn = useRef(null); //declare ref
  useEffect(() => {
    if (alwaysFocused) {
      (
        textIn.current || { setNativeProps: (selection: any) => {} }
      ).setNativeProps({
        selection: { start: 0, end: 0 },
      });
    }
  });

  return (
    <>
      {showLabel && <CustomText style={styles.title}>{label}</CustomText>}
      <Controller
        control={control}
        name={name}
        defaultValue={defaultValue}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            ref={textIn}
            {...inputProps}
            style={[
              styles.input,
              rounded && { borderRadius: theme.space.xxs },
              inputStyle || {},
            ]}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            placeholderTextColor={theme.colors.contrast}
            placeholder={staticHolder}
          />
        )}
      />

      {!!errorMessage && (
        <CustomText style={styles.error}>{errorMessage}</CustomText>
      )}
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  input: {
    padding: theme.space.s,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    fontSize: theme.fontSizes.small,
    letterSpacing: 0.3,
    color: theme.colors.textColor,
  },
  title: {
    alignSelf: 'flex-start',
    paddingVertical: theme.space.m,
    fontSize: theme.fontSizes.medium,
    fontWeight: '500',
    color: theme.colors.primary,
  },
  error: {
    alignSelf: 'flex-start',
    marginVertical: theme.space.xxs,
    color: 'red',
  },
}));

export interface IControlledTextInputProps extends TextInputProps {
  control: Control<FieldValues> | undefined;
  errorMessage?: string;
  name: string;
  label: string;
  staticHolder: string;
  showLabel?: boolean;
  inputStyle?: StyleProp<TextStyle>;
  placeHolder?: string;
  alwaysFocused?: boolean;
  rounded?: boolean;
}
export default ControlledTextInput;
