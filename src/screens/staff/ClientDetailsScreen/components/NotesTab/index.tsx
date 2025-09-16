import { View, FlatList, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ActivityIndicator } from 'react-native';
import {
  deleteStaffNote,
  getStaffNotes,
} from 'containers/ContactsList/slice/actions';
import { selectClient } from 'containers/CurrentClient/slice/selectors';
import {
  selectClientNotes,
  selectLoading,
} from 'containers/ContactsList/slice/selectors';
import useTheme from 'hooks/useTheme';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { RoundButton } from 'components/RoundButton';
import { CustomTabNavigator } from 'navigators/CustomTabNavigator';
import { SCREENS } from 'navigators/constants';

import AddNote from './components/AddNote';
import ContactCard from 'components/ContactSection/ContactCard';

const NotesTab: React.FC<INotesTabProps> = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const buttonWidth = Dimensions.get('window').width * 0.5;

  const [editEnabled, setEditEnabled] = useState(false);
  const [count, setCount] = useState(0);
  const [editNote, setEditNote] = useState('');
  const client = useSelector(selectClient);
  const loading = useSelector(selectLoading);
  const clientNotes = useSelector(selectClientNotes);

  useEffect(() => {
    if (client) {
      dispatch(getStaffNotes({ client_id: client.id }));
    }
  }, [client, count, dispatch]);

  const handlePress = (item) => {
    setEditEnabled(true);
    setEditNote(item);
  };

  const handleDelete = (item) => {
    dispatch(deleteStaffNote({ id: item.id }));
    setCount((value) => value + 1);
  };

  if (loading)
    return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ flex: 2.5 }}>
        <FlatList
          contentContainerStyle={{
            marginTop: theme.space.s,
            paddingBottom: 180,
          }}
          ListEmptyComponent={
            <ListEmptyComponent
              title="No Notes"
              description="Currently there is no notes connected with this client!"
            />
          }
          data={clientNotes}
          renderItem={({ item, index }) => (
            <ContactCard
              item={item}
              title={item.staff_nickname}
              date={item.date_added}
              content={item.content}
              onPress={handlePress}
              index={index}
              setCount={setCount}
              handleDelete={() => handleDelete(item)}
            />
          )}
          style={{
            paddingHorizontal: theme.space.s,
          }}
        />
      </View>
      <View style={{ flex: 1 }}>
        <AddNote
          key={editNote}
          loading={loading.updateClient}
          editEnabled={editEnabled}
          setEditEnabled={setEditEnabled}
          client={client}
          setCount={setCount}
          editNote={editNote}
          setEditNote={setEditNote}
        />

        <RoundButton
          saveButton
          title="Add Note"
          style={{
            backgroundColor: theme.colors.primary,
            padding: theme.space.s,
            marginHorizontal: theme.space.s,
            marginTop: theme.space.xxs,
            marginBottom: theme.space.m,
          }}
          onPress={() => setEditEnabled(!editEnabled)}
        />
      </View>
    </View>
  );
};

export interface INotesTabProps {}

export default NotesTab;
