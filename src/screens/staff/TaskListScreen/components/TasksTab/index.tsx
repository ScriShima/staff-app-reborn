import { useFocusEffect } from '@react-navigation/native';
import {
  UpdateTaskAction,
  getMoreTasksAction,
  getTasksAction,
  setFocusedTabAction,
} from 'containers/TaskAndNotes/slice/actions';
import {
  selectLoading,
  selectRefreshing,
  selectTaskLabels,
  selectTaskList,
} from 'containers/TaskAndNotes/slice/selectors';
import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import JSONTree from 'react-native-json-tree';
import { useDispatch, useSelector } from 'react-redux';
import { COLUMNS } from '../../constants';
import Task from '../TaskComponent';
import Feather from 'react-native-vector-icons/Feather';
import { translate } from 'i18n';
import messages from '../../messages';
import useTheme from 'hooks/useTheme';
import { BottomSheet } from 'components/BottomSheet';
import { TouchableOpacity } from 'react-native';
import { navigate } from 'utils/rootNavigation';
import { SCREENS } from 'navigators/constants';
import { FormattedMessage } from 'components/FormattedMessage';
import TaskCard from 'components/TaskCard';
import TaskType from 'containers/TaskList/componenets/TaskType';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import _ from 'lodash';
import CustomText from 'components/CustomText';
import { RoundButton } from 'components/RoundButton';
import { deleteTaskAction } from 'containers/CurrentTask/slice/actions';
import { selectUser } from 'containers/AuthHelper/slice/selectors';

const TasksTabComponent: React.FC<ITasksTabComponentProps> = ({
  route: { name },
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const tasks = useSelector(selectTaskList);
  const labels = useSelector(selectTaskLabels);
  const loading = useSelector(selectLoading);
  const refreshing = useSelector(selectRefreshing);
  const styles = makeStyles();
  const user: any = useSelector(selectUser);

  const [currentTask, setCurrentTask] = useState<any>([]);

  const [visible, setVisible] = useState(false);

  const column = COLUMNS.find((filter) => filter.name == name) || {
    name: '',
    filters: {
      status: 'DONT_SEND',
    },
  };

  useFocusEffect(
    React.useCallback(() => {
      dispatch(setFocusedTabAction(column));
    }, []),
  );

  const toggleBottomNavigationView = () => {
    setVisible(!visible);
  };
  return (
    <>
      {/* <JSONTree hideRoot data={{ column, tasks }} /> */}
      {(loading.tasks || refreshing) && (
        <ActivityIndicator size="large" color={theme.colors.primary} />
      )}
      <>
        {tasks.length == 0 ? (
          <>
            {!refreshing && !loading.tasks && (
              <View style={{ flex: 1, alignItems: 'center', padding: 10 }}>
                <Feather name="check-circle" style={{}} size={50} />
                <CustomText
                  style={{ fontWeight: 'bold', fontSize: 20, padding: 16 }}>
                  {translate(messages.noTasks.scope, messages.noTasks.options)}
                </CustomText>
                <CustomText style={{ fontSize: 16 }}>
                  {`${translate(
                    messages.youHaveNo.scope,
                    messages.youHaveNo.options,
                  )} "${column.name}"`}
                </CustomText>
              </View>
            )}
          </>
        ) : (
          <FlatList
            keyExtractor={(item) => item.id}
            data={tasks}
            onEndReached={() => {
              dispatch(getMoreTasksAction());
            }}
            contentContainerStyle={{
              paddingBottom: theme.insets.bottom + theme.space.s,
            }}
            // onEndReachedThreshold={5}
            renderItem={({ item: task, index }) => {
              return (
                <Task
                  task={task}
                  onPress={() => {
                    setCurrentTask(task);
                    toggleBottomNavigationView();
                  }}
                  labels={labels}
                  onComplete={() => {
                    dispatch(
                      UpdateTaskAction({
                        status: 'complete',
                        id: task.id,
                        staff_id: task.staff_id,
                        title: task.title,
                        client_id: task.client_id,
                        category_id: task.category_id,
                      }),
                    );
                  }}
                />
              );
            }}
          />
        )}
      </>
      <BottomSheet
        visible={visible}
        onBackButtonPress={toggleBottomNavigationView}
        //Toggling the visibility state on the click of the back botton
        onBackdropPress={toggleBottomNavigationView}
        //Toggling the visibility state on the clicking out side of the sheet
      >
        <View style={styles.bottomNavigationView}>
          <CustomText style={styles.black}>
            {`${currentTask.type}`.toUpperCase()} task type
          </CustomText>
          <View style={styles.BottomSheetHeader}>
            <RoundButton
              onPress={() => {
                dispatch(
                  deleteTaskAction({
                    id: currentTask.id,
                    staff: user.reference_data?.id,
                  }),
                );
                toggleBottomNavigationView();
              }}
              title={translate(
                messages.deleteTask.scope,
                messages.deleteTask.options,
              )}></RoundButton>

            <RoundButton
              onPress={() => {
                navigate(SCREENS.ADD_TASK as never, {
                  actionType: 'update',
                  task: currentTask,
                });
                toggleBottomNavigationView();
              }}
              title={translate(
                messages.editTask.scope,
                messages.editTask.options,
              )}></RoundButton>
          </View>
          <View style={styles.seperator}></View>
          <TaskCard
            onPress={() => {
              navigate(SCREENS.ADD_TASK as never, {
                actionType: 'update',
                task: currentTask,
              });
              toggleBottomNavigationView();
            }}
            task={currentTask.title}
            time={currentTask.due_time}
            date={currentTask.due_date}
          />
          <TaskType
            onNavigate={toggleBottomNavigationView}
            task={currentTask}
          />
        </View>
      </BottomSheet>
    </>
  );
};
export interface ITasksTabComponentProps {
  route: { name: string };
}

const makeStyles = makeStyleSheet((theme) => ({
  bottomNavigationView: {
    backgroundColor: theme.colors.background,
    width: '100%',
    height: 400,
    borderTopLeftRadius: theme.space.s,
    borderTopRightRadius: theme.space.s,
    paddingVertical: theme.space.m,
  },
  BottomSheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    color: theme.colors.text?.primary,
    width: '100%',
    paddingHorizontal: theme.space.m,
  },
  black: {
    width: '100%',
    textAlign: 'center',
    color: theme.colors.textColor,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.space.s,
  },
  seperator: {
    width: '100%',
    borderBottomWidth: 1,
    borderColor: 'grey',
    marginTop: theme.space.m,
  },
}));
export default TasksTabComponent;
