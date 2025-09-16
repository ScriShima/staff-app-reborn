import React from 'react';

import {
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';

import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { format } from 'date-fns';

import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';

const TaskCard: React.FC<ITaskCardProps> = ({
  onPress,
  onPressOut,
  time,
  task,
  date,
  disabled,
}) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      onPressOut={onPressOut}
      style={styles.TaskCard}>
      <View style={styles.iconHolder}>
        <AntDesign name="checkcircleo" style={styles.icon} size={35} />
      </View>
      <View style={styles.textHolder}>
        <View>
          {/* <CustomText style={styles.taskText}>{task}</CustomText> */}
          {task?.includes('%') ? (
            <CustomText style={{ fontSize: 15 }}>
              <CustomText style={{ color: theme.colors.primary }}>
                {task.split('%')[0]} -{' '}
              </CustomText>
              {task.split('%')[1]}
            </CustomText>
          ) : (
            <CustomText style={{ fontSize: 15 }}>{task}</CustomText>
          )}
        </View>
        <View>
          <CustomText style={styles.date}>
            {date} {time}
          </CustomText>
        </View>
      </View>
      {!disabled && (
        <View style={styles.arrow}>
          <IconComponent
            name="chevron-right"
            iconSet="MaterialCommunityIcons"
            size={25}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

export interface ITaskCardProps {
  onPress?: any;
  onPressOut?: any;
  time?: Date;
  task: String;
  date: Date;
  disabled?: boolean;
}

const makeStyles = makeStyleSheet((theme) => ({
  TaskCard: {
    backgroundColor: theme.colors.background,
    borderColor: 'black',
    display: 'flex',
    flexDirection: 'row',
    padding: theme.space.xxxs,
    alignItems: 'center',
  },
  textHolder: {
    flexDirection: 'column',
    flex: 1,
    flexWrap: 'wrap',
    flexShrink: 1,
    paddingHorizontal: theme.space.xs,
    paddingVertical: theme.space.s,
  },
  taskText: {
    color: 'black',
  },
  date: {
    color: 'grey',
    paddingVertical: theme.space.xxxs,
  },
  iconHolder: {
    paddingHorizontal: theme.space.s,
    justifyContent: 'center',
  },
  icon: {
    color: 'grey',
  },
  arrow: {
    color: 'black',
    justifyContent: 'center',
    paddingHorizontal: theme.space.xxs,
  },
  viewButton: {
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    color: 'black',
    paddingHorizontal: theme.space.xs,
    paddingVertical: theme.space.m,
  },
}));

export default TaskCard;
