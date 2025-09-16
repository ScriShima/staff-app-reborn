import { SafeAreaView, View, Text } from 'react-native';
import React, { useState } from 'react';
import { BottomSheet } from 'components/BottomSheet';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import {
  addSaffNote,
  updateStaffNote,
} from 'containers/ContactsList/slice/actions';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import ControllerArea from '../ControllerArea';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import { createTASKAction } from 'containers/CurrentTask/slice/actions';

import moment from 'moment';
const AddNote: React.FC<IAddNoteProps> = ({
  editEnabled,
  setEditEnabled,
  loading,
  client,
  setCount,
  editNote,
  setEditNote,
}) => {
  const styles = makeStyles();
  const theme = useTheme();
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const [isSwitchOn, setIsSwitchOn] = useState(false);

  const {
    handleSubmit,
    formState: { errors },
    control,
  } = useForm({
    mode: 'onChange',
    resolver: yupResolver(schema),
  });
  function toggleEdit() {
    setEditNote('');
    setEditEnabled(!editEnabled);
  }

  const addNote = ({ note }) => {
    dispatch(
      addSaffNote({
        client_id: client.id,
        staff_id: user.reference_data.id,
        content: note,
      }),
    );
    if (isSwitchOn) {
      const currentDate = moment().format('DD.MM.YYYY hh:mmA');
      let name = 'New Task ' + currentDate;

      dispatch(
        createTASKAction({
          title: name,
          client_id: client.id,
          staff_id: user.reference_data.id,
        }),
      );
    }
    setEditEnabled(false);
    setCount((value) => value + 1);
  };
  const handleEdit = ({ note }) => {
    dispatch(
      updateStaffNote({
        client_id: client.id,
        staff_id: user.reference_data.id,
        content: note,
        id: editNote.id,
      }),
    );

    setEditEnabled(false);
    setCount((value) => value + 1);
  };
  return (
    <SafeAreaView>
      <BottomSheet
        visible={editEnabled}
        onBackButtonPress={() => {
          setEditEnabled(false);
        }}
        onBackdropPress={() => {
          setEditEnabled(false);
        }}>
        <View
          style={{
            backgroundColor: theme.colors.background,
            flex: 1,
            padding: 20,
          }}>
          <ControllerArea
            name={'note'}
            label={editNote ? 'Edit Note' : 'Add Note'}
            errorMessage={errors.note?.message}
            showLabel
            staticHolder={
              editNote ? editNote.content : 'Start typing to leave a note ...'
            }
            editNote={editNote ? true : false}
            control={control}
            keyboardType={'default'}
            value={''}
            defaultValue={editNote ? editNote.content : ''}
            isSwitchOn={isSwitchOn}
            setIsSwitchOn={setIsSwitchOn}
          />
          <View style={styles.associatedContainer}>
            <CustomText>Associated with</CustomText>
            <View style={{ alignItems: 'flex-start' }}>
              <View style={styles.associatedIcon}>
                <IconComponent
                  iconSet="AntDesign"
                  name="user"
                  size={30}
                  color={theme.colors.textColor}
                  style={{ paddingHorizontal: theme.space.xs }}
                />
                <Text>{client.name + ' ' + client.surname}</Text>
              </View>
            </View>
          </View>

          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'space-around',
              paddingVertical: theme.space.s,
            }}>
            <RoundButton
              title={'Cancel'}
              style={styles.cancelButton}
              containerStyle={{ width: '50%' }}
              onPress={toggleEdit}
            />

            <RoundButton
              containerStyle={{ width: '50%' }}
              title={editNote ? 'Update' : 'Save'}
              saveButton
              style={styles.saveButton}
              onPress={() => {
                if (editNote) {
                  handleSubmit(handleEdit)();
                } else {
                  handleSubmit(addNote)();
                }
              }}
            />
          </View>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  saveButton: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  cancelButton: {
    borderColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  associatedContainer: {
    borderWidth: 1,
    borderTopWidth: 0,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderColor: theme.colors.secondary,
    padding: theme.space.s,
  },
  associatedIcon: {
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    padding: theme.space.xs,
    borderRadius: 20,
    marginTop: theme.space.xs,
    flexDirection: 'row',
    alignItems: 'center',
  },
}));

export interface IAddNoteProps {
  loading: boolean;
  editEnabled: boolean;
  setEditEnabled: (enabled: boolean) => void;
  clientId: string | number;
  setCount: (value: any) => void;
  editNote: any;
  setEditNote: (value: any) => void;
  id: number;
}

export default AddNote;
