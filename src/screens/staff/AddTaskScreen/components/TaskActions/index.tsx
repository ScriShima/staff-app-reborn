import React from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import messages from '../../messages';
import { FormattedMessage } from 'components/FormattedMessage';
import {
  selectCurrentTask,
  selectLoading,
} from 'containers/CurrentTask/slice/selectors';
import {
  createAppointmentAction,
  updateAppointmentAction,
} from 'containers/CurrentBooking/slice/actions';
import { format } from 'date-fns';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { useNavigation } from '@react-navigation/native';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import { translate } from 'i18n';
import { createTASKAction } from 'containers/CurrentTask/slice/actions';
import {
  UpdateTaskAction,
  getTasksLabelsSuccessAction,
} from 'containers/TaskAndNotes/slice/actions';
import {
  selectTaskCategories,
  selectTaskLabels,
} from 'containers/TaskAndNotes/slice/selectors';
import moment from 'moment';
import { RoundButton } from 'components/RoundButton';

const TaskActionsComponent: React.FC<ITaskActionsComponentProps> = ({
  actionType,
  task: taskProp,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const styles = makeStyles();

  const loading = useSelector(selectLoading);
  const task = useSelector(selectCurrentTask);
  console.log(task, 'fjsadklfjdslkfasdjf;slkjf;lsdfjs;lkj');
  const createTask = () => {
    if (!task.title || task.title == '') {
      return dispatch(
        showAlertAction({
          title: translate(
            messages.plzAddTitle.scope,
            messages.plzAddTitle.options,
          ),
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    }

    if (!task.client) {
      return dispatch(
        showAlertAction({
          title: translate(
            messages.plzAddClient.scope,
            messages.plzAddClient.options,
          ),
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    }
    if (!task.staff) {
      return dispatch(
        showAlertAction({
          title: translate(
            messages.plzAddStaff.scope,
            messages.plzAddStaff.options,
          ),
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    }
    console.log(actionType);

    if (actionType === 'update') {
      dispatch(UpdateTaskAction({ id: taskProp.id }));
    } else dispatch(createTASKAction());
    navigation.goBack();
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}>
        <RoundButton
          title={translate(messages.cancel.scope, messages.cancel.options)}
          style={styles.cancelButton}
          containerStyle={{ width: '50%' }}
          onPress={() => navigation.goBack()}></RoundButton>

        <RoundButton
          disabled={loading}
          loading={loading}
          containerStyle={{ width: '50%' }}
          title={translate(messages.save.scope, messages.save.options)}
          saveButton
          style={styles.saveButton}
          onPress={() => createTask()}></RoundButton>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    bottom: 0,
    paddingTop: theme.space.s,
    paddingBottom: theme.insets.bottom + theme.space.s,
    width: theme.dimensions.width,
    borderTopColor: 'grey',
    borderTopWidth: 1,
    alignSelf: 'center',
    backgroundColor: theme.colors.background,
  },
  priceText: {
    fontSize: 18,
    padding: theme.space.s,
  },
  saveButton: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  cancelButton: {
    flex: 1,
    borderColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  cancelText: {
    color: theme.colors.primary,
    textAlign: 'center',
  },
  saveText: { textAlign: 'center' },
}));

export type ActionType = 'add' | 'update';
export interface ITaskActionsComponentProps {
  actionType: ActionType;
  task?: any;
}
export default TaskActionsComponent;
