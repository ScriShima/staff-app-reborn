import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import StarBlock from 'components/StarBlock';
import { FormattedMessage } from 'components/FormattedMessage';
import Separator from 'components/Separator';
import CustomText from 'components/CustomText';

export default function ReviewDetailBlock({ name, value }: ReviewDetailBlock) {
  const theme = useTheme();
  return (
    <>
      <TouchableOpacity
        style={{
          padding: theme.space.s,
        }}>
        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <CustomText
            style={{
              marginLeft: theme.space.s,
              fontSize: theme.fontSizes.medium,
            }}>
            {name}
          </CustomText>
          <StarBlock imageSize={12} rating={value} noNumber={true} />
        </View>
      </TouchableOpacity>
      <Separator></Separator>
    </>
  );
}

export type ReviewDetailBlock = {
  name: string;
  value: number;
};
