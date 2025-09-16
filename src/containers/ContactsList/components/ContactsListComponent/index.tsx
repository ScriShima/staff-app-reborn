import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import {
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  GestureResponderEvent,
} from 'react-native';

import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

import ClientCardComponent from 'screens/staff/BookingDetailsScreen/components/ClientCard';
import {
  getClientsAction,
  getClientsSearchAction,
} from 'containers/ContactsList/slice/actions';
import {
  selectClientsList,
  selectLoading,
  selectRefreshing,
} from 'containers/ContactsList/slice/selectors';

const ContactsListComponent: React.FC<IContactsListComponentProps> = ({
  keyword,
  onClientPress,
  multipleChoose,
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  // if (loading) {
  //   return (
  //     <ActivityIndicator
  //       size="large"
  //       style={{ height: '100%', width: '100%' }}
  //       color={theme.colors.primary}
  //     />
  //   );
  // }
  const [itemChoosenList, setItemChoosenList] = useState<any[]>([]);

  const clients = useSelector(selectClientsList);
  const loading = useSelector(selectLoading);
  const refreshing = useSelector(selectRefreshing);

  return (
    <FlatList
      data={clients}
      contentContainerStyle={{ paddingBottom: 300 }}
      renderItem={({ item }) => {
        return (
          <ClientCardComponent
            multipleChoose={multipleChoose}
            chosen={itemChoosenList.includes(item.id)}
            clientAvatar={item.avatar}
            clientName={item.name}
            clientSurname={item.surname}
            clientEmail={item.phone}
            onPress={() => {
              if (multipleChoose)
                if (itemChoosenList.includes(item.id)) {
                  console.log('into multiple choose--------------------------');
                  setItemChoosenList([
                    ...itemChoosenList.filter((el) => el !== item.id),
                  ]);
                } else {
                  console.log('else -------------------------------');
                  setItemChoosenList([...itemChoosenList, item.id]);
                }
              console.log('inside -------------------------------------');
              onClientPress && onClientPress(item);
            }}
          />
        );
      }}
      keyExtractor={(item) => item.id}
      ListFooterComponent={() => (
        <>
          {refreshing && (
            <ActivityIndicator
              style={{ paddingVertical: 20 }}
              color={theme.colors.primary}
            />
          )}
        </>
      )}
      onEndReached={() => {
        if (keyword === '') {
          dispatch(getClientsAction({}));
        }
      }}
      // onEndReachedThreshold={0}
    />
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
  },
  contactCard: {
    backgroundColor: theme.colors.background,
    borderColor: 'black',
  },
}));

export interface IContactsListComponentProps {
  keyword: string;
  onClientPress: ((event: GestureResponderEvent) => void) | undefined;
  multipleChoose?: boolean;
}

export interface IContactCardProps {
  id: any;
  avatar: any;
  name: string;
  surname: string;
  phone: string;
}

export default ContactsListComponent;
