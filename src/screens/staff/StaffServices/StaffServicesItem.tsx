import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';

type StaffServicesItemI = {
  name: string;
  duration: string;
  description?: string;
  checkedProp?: boolean;
  onChange: (boolean: boolean) => void;
};

const StaffServicesItem = ({
  name,
  duration,
  onChange,
  checkedProp,
  description,
}: StaffServicesItemI) => {
  const [checked, setChecked] = useState(checkedProp || false);
  const theme = useTheme();
  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: theme.space.s,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <BouncyCheckbox
            isChecked={checked}
            size={25}
            fillColor={theme.colors.primary}
            onPress={(bool) => {
              setChecked(!checked);
              onChange(bool);
            }}
            style={{ padding: 8 }}
          />
          <View>
            <CustomText
              style={{
                fontSize: theme.fontSizes.large,
                color: theme.colors.textColor,
              }}>
              {name}
            </CustomText>

            <CustomText style={{ color: theme.colors.primary }}>
              {description}
            </CustomText>
          </View>
        </View>
        <CustomText>{duration}</CustomText>
      </View>
    </View>
  );
};

export default StaffServicesItem;

const styles = StyleSheet.create({});
