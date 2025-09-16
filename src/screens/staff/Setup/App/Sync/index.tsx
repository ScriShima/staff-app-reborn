import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  PermissionsAndroid,
  ScrollView,
} from 'react-native';
import Permissions, {
  PERMISSIONS,
  RESULTS,
  request as requestPermission,
  requestMultiple as requestMultiplePermissions,
  check,
} from 'react-native-permissions';

import SyncService from '../../Sync';
import { Platform } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import { Dimensions } from 'react-native';
import useTheme from 'hooks/useTheme';
import { View } from 'react-native';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import CustomText from 'components/CustomText';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import Contacts, { Contact } from 'react-native-contacts';
import { useDispatch, useSelector } from 'react-redux';
import { selectClientsList } from 'containers/ContactsList/slice/selectors';
import { object } from 'yup';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addClientAction } from 'containers/NewClient/slice/actions';

const TOAST_OPTIONS = {
  text1: translate(messages.selectNever.scope, messages.selectNever.options),
  visibilityTime: 5000,
  type: 'error',
};

function StaffSetupAppSync() {
  const theme = useTheme();
  const styles = makeStyles();
  const [isLoading, setIsLoading] = useState(true);

  const [hasCalendarSync, setHasCalendarSync] = useState(false);
  const [hasContactsSync, setHasContactsSync] = useState(false);
  const [hasCallerId, setHasCallerId] = useState(false);
  const [phoneContacts, setPhoneContacts] = useState<Contact[]>([]);
  const [avatar, setAvatar] = useState('');
  const dispatch = useDispatch();
  useEffect(() => {
    if (!hasCalendarSync && !hasContactsSync && !hasCallerId) {
      SyncService.stop();
    }
  });

  useEffect(() => {
    const iOSPermissions = async () => {
      setHasCalendarSync(await SyncService.calendar.isEnabled());
      setHasCallerId(await SyncService.callerId.isEnabled());
      const iosContactsPermission = await check(PERMISSIONS.IOS.CONTACTS);
      setHasContactsSync(iosContactsPermission === RESULTS.GRANTED);
      setIsLoading(false);
    };

    async function checkPermissions() {
      setHasCalendarSync(await SyncService.calendar.isEnabled());
      setHasCallerId(await SyncService.callerId.isEnabled());

      const hasContactsRead = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
      );
      const hasContactsWrite = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
      );

      setHasContactsSync(hasContactsRead && hasContactsWrite);
      setIsLoading(false);
    }

    if (Platform.OS === 'ios') iOSPermissions();
    else if (Platform.OS === 'android') checkPermissions();
  }, []);

  useEffect(() => {
    if (hasContactsSync) {
      console.log('HAS CONTACT SYNC === true');
      checkIfContactExists();
    }
  }, [hasContactsSync]);

  const checkIfContactExists = async () => {
    console.log('checkIfContactExists');
    try {
      const contacts = await Contacts?.getAll();
      console.log('getContact');
      const filteredContacts = contacts.filter(
        (item) =>
          (item.givenName || item.familyName || item.displayName) &&
          (item.emailAddresses?.length || item.phoneNumbers?.length),
      );
      setPhoneContacts(filteredContacts);

      for (const contact of filteredContacts) {
        const payload = {
          email:
            contact.emailAddresses.length > 0
              ? contact.emailAddresses.map((item) => item.email || '')
              : '',
          name: contact.givenName,
          notes: undefined,
          phone: contact.phoneNumbers
            .map((item) => item.number.replace(/"/g, ''))
            .join(', '),
          surname: contact.familyName,
        };
        const GetInfoData = (await AsyncStorage.getItem('@infoData')) || '{}';
        const GetAddressData =
          (await AsyncStorage.getItem('@AddressData')) || '{}';
        const Info = JSON.parse(GetInfoData);
        const Address = JSON.parse(GetAddressData);
        let fullAddress =
          Address.region !== ''
            ? Address.address?.toString() +
              ', ' +
              Address.city?.toString() +
              ', ' +
              Address.region?.toString()
            : Address.address?.toString() + ', ' + Address.city?.toString();

        const addressObj = {
          address: fullAddress,
          postcode: '',
        };

        const image = {
          image_file: avatar,
        };

        const data = {
          ...payload,
          ...Info,
          ...addressObj,
          ...image,
        };
        await dispatch(addClientAction(data));
      }
    } catch (error) {
      console.error('Error occurred:', error);
    }
  };

  const handleCalendarEnable = useCallback(async (value) => {
    try {
      if (value) {
        const isEnabled = await SyncService.calendar.enable();

        if (isEnabled) {
          setHasCalendarSync(true);
        } else {
          Toast.show(TOAST_OPTIONS);
          setHasCalendarSync(false);
        }
      } else {
        await SyncService.calendar.disable();
        setHasCalendarSync(false);
      }
    } catch (err) {
      console.warn(err);

      await SyncService.calendar.disable();
      setHasCalendarSync(false);
    }
  }, []);

  const handleContactsEnable = useCallback(async (value) => {
    if (value) {
      try {
        if (Platform.OS === 'android') {
          const {
            [PermissionsAndroid.PERMISSIONS.READ_CONTACTS]: read,
            ...rest
          } = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
          ]);

          if (read === PermissionsAndroid.RESULTS.GRANTED) {
            setHasContactsSync(true);
          } else if (read === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            Toast.show(TOAST_OPTIONS);
          }
        } else if (Platform.OS === 'ios') {
          let contactsPermission = await Permissions.check(
            PERMISSIONS.IOS.CONTACTS,
          );
          if (contactsPermission !== RESULTS.GRANTED) {
            contactsPermission = await Permissions.request(
              PERMISSIONS.IOS.CONTACTS,
            );
          }
          if (contactsPermission === 'granted') {
            setHasContactsSync(true);
          }
          // RESULTS
        }
      } catch (err) {
        console.warn(err);
      }
    }
  }, []);

  const handleCallerId = useCallback(async (value) => {
    try {
      if (value) {
        const isEnabled = await SyncService.callerId.enable();

        if (isEnabled) {
          setHasCallerId(true);
        } else {
          setHasCallerId(false);
          Toast.show(TOAST_OPTIONS);
        }
      } else {
        await SyncService.callerId.disable();
        setHasCallerId(false);
      }
    } catch (err) {
      console.warn(err, 'HELLO');

      await SyncService.callerId.disable();
      setHasCallerId(false);
    }
  }, []);

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <ScrollView
        contentContainerStyle={{
          backgroundColor: theme.colors.backgroundDarker,
        }}>
        {isLoading ? (
          <ActivityIndicator
            size={'large'}
            style={{ marginTop: theme.space.s }}
          />
        ) : (
          <View style={styles.container}>
            <View style={styles.checkboxContainer}>
              <BouncyCheckbox
                isChecked={hasCalendarSync}
                onPress={handleCalendarEnable}></BouncyCheckbox>
              <CustomText>
                {translate(messages.calendar.scope, messages.calendar.options)}
              </CustomText>
            </View>

            <View style={styles.checkboxContainer}>
              <BouncyCheckbox
                isChecked={hasContactsSync}
                onPress={handleContactsEnable}></BouncyCheckbox>
              <CustomText>
                {translate(messages.contact.scope, messages.contact.options)}
              </CustomText>
            </View>
            <View style={styles.checkboxContainer}>
              <BouncyCheckbox
                isChecked={hasCallerId}
                onPress={handleCallerId}></BouncyCheckbox>
              <CustomText>
                {translate(messages.caller.scope, messages.caller.options)}
              </CustomText>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
const makeStyles = makeStyleSheet((theme) => ({
  checkboxContainer: {
    flexDirection: 'row',
    marginVertical: theme.space.s,
    alignItems: 'center',
  },
  container: {
    paddingHorizontal: theme.space.s,
  },
  icon: {
    width: 56,
    height: 56,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
  },
}));
StaffSetupAppSync.propTypes = {};

export default StaffSetupAppSync;
