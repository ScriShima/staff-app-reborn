import React, { useRef, useEffect } from 'react';
import {
  TextInput,
  TextInputProps,
  StyleProp,
  TextStyle,
  View,
  TouchableOpacity,
  Text,
  Platform,
} from 'react-native';
import { Control, Controller, FieldValues } from 'react-hook-form';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import ActionSheet from 'react-native-actionsheet';
import { Switch } from 'react-native-paper';

const ControllerArea: React.FC<IControllerAreaProps> = (props) => {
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
    isSwitchOn,
    setIsSwitchOn,
    placeHolder = '',
    editNote,
    alwaysFocused = false,
    ...inputProps
  } = props;

  const styles = makeStyles();
  const theme = useTheme();
  const actionSheetRef = useRef(null);
  const textIn = useRef(null);

  useEffect(() => {
    if (alwaysFocused) {
      (
        textIn.current || { setNativeProps: (selection: any) => {} }
      ).setNativeProps({
        selection: { start: 0, end: 0 },
      });
    }
  });

  const handleOpenActionSheet = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Camera', 'Photo Library', 'Cancel'],
          cancelButtonIndex: 2,
          destructiveButtonIndex: -1,
        },
        handleActionSheetSelection,
      );
    } else {
      actionSheetRef.current.show();
    }
  };

  const handleActionSheetSelection = (index) => {
    if (index === 0) {
      handleCamera();
    } else if (index === 1) {
      handleLibrary();
    }
  };

  const handleCamera = () => {
    const options = {
      mediaType: 'photo',
      includeBase64: true,
    };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled camera');
      } else if (response.errorMessage) {
        console.log('Camera error:', response.errorMessage);
      } else {
        // Use the selected image here
        const base64Image = response.base64;
        // Dispatch uploadClientFile or any other necessary action
      }
    });
  };

  const handleLibrary = () => {
    const options = {
      mediaType: 'photo',
      includeBase64: true,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled photo library');
      } else if (response.errorMessage) {
        console.log('Photo library error:', response.errorMessage);
      } else {
        // Use the selected image here
        const base64Image = response.base64;
        // Dispatch uploadClientFile or any other necessary action
      }
    });
  };

  return (
    <>
      {showLabel && (
        <Text
          style={{
            color: theme.colors.textColor,
            paddingBottom: theme.space.m,
            fontSize: theme.fontSizes.medium,
          }}>
          {label}
        </Text>
      )}

      <Controller
        control={control}
        name={name}
        defaultValue={defaultValue}
        render={({ field: { onChange, onBlur, value } }) => (
          <View style={styles.inputContainer}>
            <View>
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
                multiline={true}
              />
              {!!errorMessage && (
                <CustomText style={styles.error}>{errorMessage}</CustomText>
              )}
            </View>
            <View
              style={{
                justifyContent: 'space-between',
                flexDirection: 'row',
                paddingLeft: theme.space.xs,
              }}>
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity onPress={handleOpenActionSheet}>
                  <IconComponent
                    iconSet="MaterialCommunityIcons"
                    name="camera-outline"
                    size={30}
                    color={theme.colors.textColor}
                    style={{ paddingHorizontal: theme.space.xs }}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleOpenActionSheet}>
                  <IconComponent
                    iconSet="MaterialCommunityIcons"
                    name="attachment"
                    size={30}
                    color={theme.colors.textColor}
                    style={{ paddingHorizontal: theme.space.xs }}
                  />
                </TouchableOpacity>
              </View>
              {!editNote && (
                <View style={styles.switchContainer}>
                  <CustomText>Follow up task</CustomText>
                  <Switch
                    value={isSwitchOn}
                    onValueChange={() => setIsSwitchOn((value) => !value)}
                    color={theme.colors.primary}
                  />
                </View>
              )}
            </View>
            {Platform.OS === 'android' && (
              <ActionSheet
                ref={actionSheetRef}
                options={['Camera', 'Photo Library', 'Cancel']}
                cancelButtonIndex={2}
                destructiveButtonIndex={-1}
                onPress={handleActionSheetSelection}
              />
            )}
          </View>
        )}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  inputContainer: {
    flexDirection: 'column',
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    // height: 200,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  input: {
    height: 160,
    color: theme.colors.textColor,
    letterSpacing: 0.3,
    padding: theme.space.s,
    fontSize: theme.fontSizes.small,
  },
  error: {
    alignSelf: 'flex-start',
    marginVertical: theme.space.xxs,
    color: 'red',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.space.xs,
  },
}));

export interface IControllerAreaProps extends TextInputProps {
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
  isSwitchOn?: boolean;
  setIsSwitchOn: () => void;
  editNote: boolean;
}
export default ControllerArea;
