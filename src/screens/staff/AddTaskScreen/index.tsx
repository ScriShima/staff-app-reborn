import ContactListPickerContainer from 'containers/ContactsList/ContactPicker';
import {
  IBookingClient,
  IBookingStaff,
} from 'containers/currentBooking/slice/types';
import {
  setSelectedclientAction,
  setSelectedStaffAction,
  setDateAction,
  setDueDateAction,
  setReminderDateAction,
  setLogTitletion,
  setLogDetailsAction,
  createTASKSuccessAction,
  changeCurrentTask,
} from 'containers/CurrentTask/slice/actions';
import { selectCurrentTask } from 'containers/CurrentTask/slice/selectors';
import TasksAndNotesContainer from 'containers/TaskAndNotes';
import useTheme from 'hooks/useTheme';
import { translate } from 'i18n';
import React, { useEffect } from 'react';
import {
  Text,
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DatePickerComponent from '../Appointment/components/DatePicker';
import StaffPickerComponent from '../Appointment/components/StaffPicker';
import DueDatePickerComponent from './components/DueDatePicker';
import LabelPickerComponent from './components/LabelPicker';
import StagePickerComponent from './components/StagePicker';
import TaskActionsComponent from './components/TaskActions';
import TaskTitleInput from './components/TaskTitleInput';
import messages from './messages';
import { selectClientsList } from 'containers/ContactsList/slice/selectors';
import { selectClient } from 'containers/TaskList/slice/selectors';
import { selectStaffList } from 'containers/StaffList/slice/selectors';
import {
  getTasksCategoriesAction,
  getTasksCategoriesSuccessAction,
  getTasksLabelsAction,
  getTasksLabelsSuccessAction,
} from 'containers/TaskAndNotes/slice/actions';
import {
  selectTaskCategories,
  selectTaskLabels,
} from 'containers/TaskAndNotes/slice/selectors';

const AddTaskScreen: React.FC<IAddTaskScreenProps> = (props) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { staff, client } = useSelector(selectCurrentTask);
  const test = useSelector(selectCurrentTask);
  const selectedLabels = useSelector(selectTaskLabels);

  const clients = useSelector(selectClientsList);
  const selectedClient = useSelector(selectClient);
  // console.log(selectedClient, 'SELECTED CLIENT SELECTOR');
  const staffList = useSelector(selectStaffList);
  const categories = useSelector(selectTaskCategories);

  const { actionType, task } = props.route.params || {};
  console.log(task, 'TASK ADD TASK SCREEN-------------');
  useEffect(() => {
    if (!categories?.length) {
      dispatch(getTasksCategoriesAction());
    }
    if (!selectedLabels?.length) {
      dispatch(getTasksLabelsAction());
    }

    return () => {
      dispatch(setSelectedclientAction({}));
      const updatedLabels = selectedLabels.map((lbl: any) => ({
        ...lbl,
        selected: false,
      }));
      dispatch(getTasksLabelsSuccessAction(updatedLabels));
    };
  }, []);

  useEffect(() => {
    if (clients) {
      if (task) {
        // dispatch(changeCurrentTask({ ...task, taskType: task.type }));
        // console.log(task.client_id, 'ID', client?.id, 'ID');

        const clientSelected = clients.find(
          (item) => Number(item.id) === Number(task.client_id),
        );
        console.log(clientSelected, 'CLIENT SELECTED');

        if (clientSelected)
          dispatch(
            setSelectedclientAction({
              id: task.client_id,
              avatar: clientSelected.avatar,
              name: clientSelected.name || task.client_name,
              surname: task.client_surname,
              phone: clientSelected.phone,
            }),
          );
        // console.log(clientSelected, 'CLIENTSELECTED');

        dispatch(setLogTitletion(task.title));
        dispatch(setLogDetailsAction(task.notes));
        const staffSelected = staffList.find(
          (item) => item.id === task.staff_id,
        );

        const newDueDate = new Date(task.due_date + 'T' + task.due_time + 'Z');
        newDueDate.setTime(
          newDueDate.getTime() + new Date().getTimezoneOffset() * 60 * 1000,
        );

        const newReminderDate = new Date(task.reminderDate);
        newReminderDate.setTime(
          newReminderDate.getTime() +
            new Date().getTimezoneOffset() * 60 * 1000,
        );
        dispatch(setDueDateAction(newDueDate));
        dispatch(
          setReminderDateAction(task.reminderDate ? newReminderDate : null),
        );

        setTimeout(() => {
          const splittedLabels = task.labels?.split(',');
          if (splittedLabels) {
            dispatch(
              getTasksLabelsSuccessAction(
                selectedLabels.map((lbl: any) => {
                  return splittedLabels.includes(lbl.id)
                    ? { ...lbl, selected: true }
                    : lbl;
                }),
              ),
            );
          }

          const stage = task.category_id;

          if (stage) {
            dispatch(
              getTasksCategoriesSuccessAction(
                categories.map((lbl: any) => {
                  return Number(stage) === Number(lbl.id)
                    ? { ...lbl, selected: true }
                    : lbl;
                }),
              ),
            );
          }
        }, 1000);

        if (staffSelected)
          dispatch(
            setSelectedStaffAction({
              id: staffSelected.id,
              full_name: staffSelected.full_name,
            }),
          );
      } else {
        dispatch(setSelectedStaffAction(null));
        dispatch(setLogTitletion(''));
        dispatch(setLogDetailsAction(''));
      }
    }
  }, [clients]);

  return (
    <>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: theme.insets.bottom + 100,
        }}
        style={{
          backgroundColor: theme.colors.background,
          flex: 1,
          padding: theme.space.s,
          // marginBottom: theme.insets.bottom,
        }}>
        <TasksAndNotesContainer />
        <TaskTitleInput />
        {!!task && !selectedClient.data ? null : (
          <ContactListPickerContainer
            selectedClient={
              client || selectedClient.data || selectedClient || undefined
            }
            onClientSelected={({
              id,
              avatar,
              name,
              surname,
              phone,
            }: IBookingClient) => {
              dispatch(
                setSelectedclientAction({
                  id,
                  avatar,
                  name,
                  surname,
                  phone,
                }),
              );
            }}
          />
        )}
        <StaffPickerComponent
          selectedStaff={staff || { id: '', full_name: '' }}
          onStaffSelected={({ id, full_name }: IBookingStaff) =>
            dispatch(setSelectedStaffAction({ id, full_name }))
          }
        />
        {!!test.dueDate && !isNaN(test.dueDate) && (
          <DatePickerComponent
            title={translate(messages.dueDate.scope, messages.dueDate.options)}
            selectedDate={test.dueDate}
            onDateSelected={(date) => {
              dispatch(setDueDateAction(date));
            }}
          />
        )}
        {/* <DatePickerComponent
          title={translate(messages.reminder.scope, messages.reminder.options)}
          selectedDate={reminderDate}
          onDateSelected={(date) => {
            dispatch(setReminderDateAction(date));
          }}
        /> */}
        <LabelPickerComponent tasks={task?.labels?.split(',') || []} />
        <StagePickerComponent tasks={task?.labels?.split(',') || []} />
      </ScrollView>
      <TaskActionsComponent
        task={task}
        actionType={actionType ? actionType : 'add'}
      />
    </>
  );
};
export interface IAddTaskScreenProps {
  route: {
    params: {
      actionType: 'add' | 'update';
      task?: any;
    };
  };
}
export default AddTaskScreen;
