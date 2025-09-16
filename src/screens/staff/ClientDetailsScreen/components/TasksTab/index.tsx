import React, { useState, useCallback } from 'react';
import { View, FlatList, ActivityIndicator, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteStaffTask,
  getTasksAction,
} from 'containers/TaskList/slice/actions';
import {
  selectTaskList,
  selectLoading,
} from 'containers/TaskList/slice/selectors';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import useTheme from 'hooks/useTheme';
import { selectClient } from 'containers/CurrentClient/slice/selectors';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { CustomTabNavigator } from 'navigators/CustomTabNavigator';
import { SCREENS } from 'navigators/constants';
import { RoundButton } from 'components/RoundButton';
import { navigate } from 'utils/rootNavigation';
import ContactCard from 'components/ContactSection/ContactCard';
import { useFocusEffect } from '@react-navigation/native';

const TasksTab: React.FC<ITasksTabProps> = () => {
  const buttonWidth = Dimensions.get('window').width * 0.5;

  const theme = useTheme();
  const dispatch = useDispatch();
  const taskList = useSelector(selectTaskList);
  const loading = useSelector(selectLoading);
  const client = useSelector(selectClient);
  const user = useSelector(selectUser);

  const [loadingDispatch, setLoadingDispatch] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const timeout = setTimeout(() => {
        dispatch(
          getTasksAction({
            staff_id: user.reference_data.id,
            limit: 20,
            page: 0,
            client_id: client.id,
          }),
        );
        setLoadingDispatch(false);
      }, 700);

      return () => clearTimeout(timeout);
    }, [client, dispatch, user]),
  );

  const handleNavigate = () => {
    navigate(SCREENS.ADD_TASK as never, {
      actionType: 'add',
      staff_props: user.reference_data,
      client_props: client,
      task_props: [],
    });
  };

  const handleEdit = (item) => {
    navigate(SCREENS.ADD_TASK as never, {
      actionType: 'update',
      task: item,
      client_props: client,
      staff_props: user.reference_data,
    });
  };
  const handleDelete = async (item) => {
    await dispatch(
      deleteStaffTask({ id: item.id, staff_id: user.reference_data.id }),
    );
    await dispatch(
      getTasksAction({
        staff_id: user.reference_data.id,
        limit: 20,
        page: 0,
        client_id: client.id,
      }),
    );
  };

  if (loading || loadingDispatch)
    return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <>
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <View style={{ flex: 2.5 }}>
          <FlatList
            contentContainerStyle={{
              marginTop: theme.space.s,
              paddingBottom: 180,
            }}
            ListEmptyComponent={
              <ListEmptyComponent
                title="No Tasks"
                description="Currently there is no task connected with this client!"
              />
            }
            data={taskList}
            renderItem={({ item, index }) => (
              <ContactCard
                item={item}
                title={item.title}
                date={item.date_added}
                content={item.notes}
                onPress={() => handleEdit(item)}
                index={index}
                handleDelete={() => handleDelete(item)}
              />
            )}
            style={{
              paddingHorizontal: theme.space.s,
            }}
          />
        </View>
        <View style={{ flex: 1 }}>
          <RoundButton
            saveButton
            title="Add Task"
            style={{
              backgroundColor: theme.colors.primary,
              padding: theme.space.s,
              marginHorizontal: theme.space.s,
              marginTop: theme.space.xxs,
              marginBottom: theme.space.m,
            }}
            onPress={handleNavigate}
          />
        </View>
      </View>
    </>
  );
};
interface ITasksTabProps {}

export default TasksTab;
