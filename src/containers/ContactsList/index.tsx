import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import {
  getClientsAction,
  getClientsSearchAction,
  setSelectedClientAction,
} from './slice/actions';
import { selectClientsList, selectLoading } from './slice/selectors';
import Ionicons from 'react-native-vector-icons/Ionicons';

import useClientsListSlice from './slice';

import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import Contacts, { Contact } from 'react-native-contacts';

import { SCREENS } from 'navigators/constants';
import ContactsListComponent from './components/ContactsListComponent';
import SearchComponent from './components/SearchComponent';
import { getClientSuccessAction } from 'containers/CurrentClient/slice/actions';
import useCurrentClientSlice from 'containers/CurrentClient/slice';
import FloatingAddButton from 'components/FloatingAddButton';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import { RoundButton } from 'components/RoundButton';
import { Alert } from 'react-native';
import { PermissionsAndroid } from 'react-native';
import { Platform } from 'react-native';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ContactsList = ({
  onPress,
  multipleChoose,
}: {
  multipleChoose: boolean;
  onPress?: (item: any) => void;
}) => {
  useClientsListSlice();
  useCurrentClientSlice();
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const navigation = useNavigation();
  const [keyword, setKeyword] = useState('');
  const loading = useSelector(selectLoading);
  const clients = useSelector(selectClientsList);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getClientsAction({ firstPage: true }));
    }, []),
  );

  const handleSearch = () => {
    if (keyword === '') {
      dispatch(getClientsAction({ firstPage: true }));
    } else {
      dispatch(
        getClientsSearchAction({
          match: keyword,
          firstPage: true,
        }),
      );
    }
  };

  async function loadContacts() {
    try {
      Platform.OS === 'android' &&
        (await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
          PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        ]));

      console.log('alo');

      Contacts?.getAll().then((contacts) => {
        console.log('alo');

        // Alert.alert(contacts.map((item) => item.givenName).join(','));
        console.log(contacts, 'CONTACTS ------------------------------');
        // const filteredContacts = contacts.filter(
        //   (item: {
        //     givenName: string;
        //     familyName: string;
        //     displayName: string;
        //     emailAddresses: string[];
        //     phoneNumbers: string[];
        //   }) =>
        //     (item.givenName || item.familyName || item.displayName) &&
        //     (item.emailAddresses?.length || item.phoneNumbers?.length),
        // );
      });
    } catch (e) {}
  }

  // function syncContacts() {
  //   Toast.show({
  //     text1: 'Sync is not implemented yet',
  //     type: 'error',
  //   });
  //   navigation.navigate(SCREENS.STAFF_SETUP_APP_SYNC, {
  //     clientId,
  //   });
  //   loadContacts();
  // }

  const handleClientPress = (item: any) => {
    const { id, avatar, name, surname, phone } = item;
    if (onPress) {
      onPress(item);
    } else {
      dispatch(
        setSelectedClientAction({
          id: id,
          avatar: avatar,
          name: name,
          surname: surname,
          phone: phone,
        }),
      );
      dispatch(getClientSuccessAction(item));
      navigation.navigate(
        SCREENS.CLIENT_DETAILS as never,
        {
          clientId: item.id,
        } as never,
      );
    }
  };

  return (
    <>
      <View style={{ backgroundColor: theme.colors.background }}>
        <SearchComponent
          onBlur={handleSearch}
          onChangeText={(text: any) => {
            setKeyword(text);
            if (text === '') {
              dispatch(getClientsAction({ firstPage: true }));
            }
          }}
          value={keyword}
        />
        {/* <RoundButton
          style={{
            marginHorizontal: theme.space.s,
            padding: theme.space.xs,
          }}
          saveButton
          title="Sync contacts"
          onPress={syncContacts}></RoundButton> */}
        <View
          style={{
            padding: theme.space.s,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <IconComponent
            style={{ marginRight: theme.space.s }}
            name={'person'}
            iconSet="Ionicons"
            size={20}
          />
          <CustomText>Loaded contacts amount - {clients?.length}</CustomText>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={theme.colors.primary}
            style={{ height: '100%', width: '100%' }}
          />
        ) : (
          <View style={styles.container}>
            <ContactsListComponent
              multipleChoose={multipleChoose}
              keyword={keyword}
              onClientPress={handleClientPress}
            />
          </View>
        )}
      </View>
      <FloatingAddButton
        onPress={async () => {
          dispatch(getClientSuccessAction(null));
          await AsyncStorage.setItem('@infoData', '');
          await AsyncStorage.setItem('@AddressData', '');
          navigation.navigate(SCREENS.NEW_CLIENT as never);
        }}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
  contactCard: {
    backgroundColor: theme.colors.background,
    borderColor: 'black',
  },
}));

export interface IContactCardProps {
  id: any;
  avatar: any;
  name: string;
  surname: string;
  phone: string;
}

export default ContactsList;
