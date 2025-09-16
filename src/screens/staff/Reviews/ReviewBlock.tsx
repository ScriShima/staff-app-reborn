import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import StarBlock from 'components/StarBlock';
import { FormattedMessage } from 'components/FormattedMessage';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import { format } from 'date-fns';

export default function ReviewBlock({
  clientName,
  rating,
  reviewText,
  date,
  employeeName,
  onPress,
  imageSize = 30,
  title,
  disabled,
}: ReviewBlock) {
  const theme = useTheme();
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={{
        backgroundColor: theme.colors.background,
        paddingHorizontal: theme.space.l,
        paddingVertical: theme.space.m,
        borderRadius: theme.space.s,
      }}>
      {/* <CustomText style={{ marginBottom: theme.space.xs }}>{title}</CustomText> */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          width: '100%',
        }}>
        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            marginBottom: theme.space.s,
          }}>
          <StarBlock imageSize={imageSize} rating={rating} noNumber={true} />

          <CustomText
            numberOfLines={1}
            style={{ marginLeft: theme.space.xxs, width: 140 }}>
            {clientName}
          </CustomText>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          {!!date ? (
            <CustomText>{format(date, 'dd MMM yyyy')}</CustomText>
          ) : (
            <CustomText style={{ color: theme.colors.contrast }}>
              Date unknown
            </CustomText>
          )}
          {!disabled && (
            <IconComponent
              style={{ marginTop: -2 }}
              color={theme.colors.contrast}
              name="chevron-right"
              iconSet="MaterialCommunityIcons"
              size={20}
            />
          )}
        </View>
      </View>
      <CustomText
        style={{
          color: !reviewText ? theme.colors.contrast : theme.colors.textColor,
        }}>
        {reviewText || 'No review message'}
      </CustomText>
      <View style={{ flexDirection: 'row', marginTop: theme.space.s }}>
        <CustomText>Employee:</CustomText>
        <CustomText
          style={{
            marginLeft: theme.space.xxs,
            color: !!employeeName
              ? theme.colors.primary
              : theme.colors.contrast,
          }}>
          {employeeName || 'Unknown'}
        </CustomText>
      </View>
    </TouchableOpacity>
  );
}

export type ReviewBlock = {
  rating: number;
  reviewText: string;
  clientName: string;
  date: Date | null;
  employeeName?: string;
  onPress?: () => void;
  imageSize?: number;
  title: string;
  disabled?: boolean;
};
