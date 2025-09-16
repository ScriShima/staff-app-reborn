import { View, Text } from 'react-native';
import React, { useState } from 'react';
import ContactsList from 'containers/ContactsList';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';
import { useDispatch } from 'react-redux';
import { sendBlastMessageAction } from 'containers/ContactsList/slice/actions';

export default function ContactsListScreen({}: {}) {
  const [contacts, setContacts] = useState<string[]>([]);
  const theme = useTheme();
  const dispatch = useDispatch();
  function onPress(item: any) {
    console.log(item);
    if (contacts.includes(item.id))
      return setContacts(contacts.filter((el) => el !== item.id));
    setContacts([...contacts, item.id]);
  }

  function sendMessage() {
    dispatch(sendBlastMessageAction(contacts));
  }
  return (
    <>
      <ContactsList multipleChoose onPress={onPress} />
      <RoundButton
        onPress={sendMessage}
        disabled={!contacts.length}
        saveButton
        style={{
          width: theme.dimensions.width * 0.9,
          paddingVertical: theme.space.xs,
        }}
        containerStyle={{
          position: 'absolute',
          bottom: theme.insets.bottom,
          left: theme.dimensions.width * 0.05,
        }}
        title={`Send message to ${contacts.length} contacts`}></RoundButton>
    </>
  );
}
