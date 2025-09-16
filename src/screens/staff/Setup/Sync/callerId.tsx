import { Alert, Linking, PermissionsAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import { Platform } from 'react-native';
import { request } from 'utils';

async function syncCallerId() {
  // TODO: use the api provided by alexd
  request
    .runAction('get_clients', { phone_only: 1, all_clients: 1 })
    .then((res) => {
      console.log(res.data.data);
      // res.data = res.data.data.map(
      //   ({ id, full_name: name, phone_numbers: numbers }: any) => ({
      //     id,
      //     name,
      //     numbers: numbers.filter((v: any) => v),
      //   }),
      // );
      // FIXME: intermediary step, remove once api is done
    })
    .catch((err) => {
      console.error('(error) get_clients: ' + err);
    });
}

async function canStart() {
  let log = null;
  let state;
  if (Platform.OS === 'android') {
    state = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
    );
    log = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.READ_CALL_LOG,
    );
  } else if (Platform.OS === 'ios') {
    // TODO: iOS permissions
    state = true;
  }

  return state && log;
}

// function showPermissionSettingsDialog() {
//   // Показать пользователю диалоговое окно с объяснением и предложением открыть настройки приложения
//   Alert.alert(
//     'Разрешения не предоставлены',
//     'Для работы приложения необходимо предоставить разрешения на чтение телефонного состояния и журнала звонков. Пожалуйста, откройте настройки приложения и предоставьте необходимые разрешения.',
//     [
//       {
//         text: 'Отмена',
//         style: 'cancel',
//       },
//       {
//         text: 'Открыть настройки',
//         onPress: openAppSettings,
//       },
//     ],
//   );
// }

// function openAppSettings() {
//   if (Platform.OS === 'android') {
//     Linking.openSettings();
//   } else if (Platform.OS === 'ios') {
//     Linking.openURL('app-settings:');
//   }
// }

/**
 * Returns a boolean indicating if the service is enabled
 * @return {Promise<boolean>}
 */
async function isEnabled() {
  const hasPermissions = await canStart();

  if (!hasPermissions) {
    return false;
  }

  const value = await AsyncStorage.getItem('@callerId_sync');

  return !!value;
}

/**
 * Checks if hour is between 00:00 and 04:00.
 * @return {Promise<boolean>} If the service should proceed with the sync
 */
async function shouldSync() {
  const now = moment();

  const midnight = now.clone().startOf('day');
  const syncCutoff = midnight.clone().add('4', 'hours');

  const willRun = now.isBetween(midnight, syncCutoff);

  return true;
}

async function sync() {
  if ((await isEnabled()) && (await shouldSync())) {
    await syncCallerId();
  }
}

/**
 * @return {Promise<boolean>}
 */
async function enable() {
  try {
    if (Platform.OS === 'ios') {
      await AsyncStorage.setItem('@callerId_sync', 'callerId_sync');
      await syncCallerId();

      return true;
    }
    const {
      [PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE]: phoneState,
      [PermissionsAndroid.PERMISSIONS.READ_CALL_LOG]: callLog,
    } = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
      PermissionsAndroid.PERMISSIONS.READ_CALL_LOG,
    ]);

    if (
      phoneState === PermissionsAndroid.RESULTS.GRANTED &&
      callLog === PermissionsAndroid.RESULTS.GRANTED
    ) {
      //await CallerId.requestRole();
      await AsyncStorage.setItem('@callerId_sync', 'callerId_sync');
      await syncCallerId();

      return true;
    }

    return false;
  } catch (err) {
    console.warn(err);

    return false;
  }
}

async function disable() {
  await AsyncStorage.removeItem('@callerId_sync');
}

export default sync;

export const callerIdControls = {
  enable,
  disable,
  isEnabled,
};
// if (!state || !log) {
//   // Один или оба разрешения отсутствуют, предложите пользователю открыть настройки для предоставления разрешений
//   showPermissionSettingsDialog();
// }
