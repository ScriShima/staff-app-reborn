import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Separator from 'components/Separator';
import CustomText from 'components/CustomText';
import useTheme from 'hooks/useTheme';

const TaskCard: React.FC<ITaskCardProps> = ({ item }) => {
  const { title, date_added, notes } = item;
  const theme = useTheme();
  return (
    <View
      style={{
        padding: theme.space.s,
        backgroundColor: theme.colors.background,
        ...theme.defaultShadow,
        borderRadius: theme.space.s,
        marginBottom: theme.space.s,
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <CustomText>{title}</CustomText>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <CustomText>{date_added}</CustomText>
        </View>
      </View>
      <Separator />
      <CustomText>{notes}</CustomText>
    </View>
  );
};

export interface ITaskCardProps {
  item: {
    title: string;
    date_added: Date;
    notes: string | null;
  };
}

export default TaskCard;
