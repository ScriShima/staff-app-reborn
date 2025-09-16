import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import { Platform } from 'react-native';
import CustomText from 'components/CustomText';

const FormPicker: React.FC<IFormPickerProps> = ({
  label,
  selectedValue,
  onValueChange,
  data,
  enabled,
  style,
}) => {
  const styles = makeStyles();
  const theme = useTheme();
  return (
    <View style={style}>
      <CustomText style={styles.text}>{label}</CustomText>
      <View style={styles.picker}>
        <Picker
          itemStyle={{ color: theme.colors.textColor }}
          enabled={enabled}
          selectedValue={selectedValue}
          onValueChange={(itemValue) => onValueChange(itemValue)}>
          {data.map((item) => (
            <Picker.Item
              key={item.value}
              label={item.label}
              value={item.value}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  picker: {
    backgroundColor: theme.colors.background,
    borderBottomColor: theme.colors.textColor,
    borderBottomWidth: Platform.OS === 'ios' ? 0 : 1.5,
    marginVertical: 5,
  },
  text: {
    alignSelf: 'flex-start',
    paddingVertical: theme.space.m,
    fontSize: theme.fontSizes.medium,
    fontWeight: '500',
    color: theme.colors.primary,
  },
}));
export interface IFormPickerProps {
  label: string;
  selectedValue: number | undefined;
  onValueChange: (newValue: any) => void;
  data: { id: number; name: string }[];
  enabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default FormPicker;
