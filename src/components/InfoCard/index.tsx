import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import Separator from 'components/Separator';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';

type InfoCardProps = {
  title: string;
  supTitle?: string;
  disabled?: boolean;
  onPress?: () => void;
};

export default function InfoCard({
  title,
  supTitle,
  disabled,
  onPress,
}: InfoCardProps) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
        padding: theme.space.s,
        backgroundColor: theme.colors.background,
        ...theme.defaultShadow,
        borderRadius: theme.space.s,
        marginBottom: theme.space.s,
      }}>
      <CustomText style={{ marginBottom: !!supTitle ? theme.space.xs : 0 }}>
        {title}
      </CustomText>
      {!!supTitle && (
        <>
          <Separator />
          <CustomText style={{ marginTop: theme.space.xs }}>
            {supTitle}
          </CustomText>
        </>
      )}
    </TouchableOpacity>
  );
}
