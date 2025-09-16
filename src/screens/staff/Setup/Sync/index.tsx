import BackgroundFetch from 'react-native-background-fetch';
import calendarSync, { calendarControls } from './calendar';
import callerIdSync, { callerIdControls } from './callerId';
import { wrapServiceEnable } from './utils';

async function syncServiceStart(taskId: any) {
  await calendarSync();
  await callerIdSync();
  BackgroundFetch.finish(taskId);
}

async function synServiceErrorHandler(e: any) {
  await BackgroundFetch.stop();
}

async function configure() {
  BackgroundFetch.configure(
    {
      minimumFetchInterval: 15,
      requiredNetworkType: BackgroundFetch.NETWORK_TYPE_ANY,
    },
    syncServiceStart,
    synServiceErrorHandler,
  );
}

async function start() {
  try {
    await BackgroundFetch.start();
  } catch (err) {
    console.warn(`[Services > Sync] Start failed: ${err}`);
  }
}

async function stop() {
  try {
    await BackgroundFetch.stop();
  } catch (err) {
    console.warn(`[Services > Sync] Stop failed: ${err}`);
  }
}

async function canStart() {
  const callerId = await callerIdControls.isEnabled();
  const calendar = await calendarControls.isEnabled();
  return callerId || calendar;
}

export default {
  configure,
  start,
  stop,
  canStart,
  calendar: wrapServiceEnable(calendarControls, configure),
  callerId: wrapServiceEnable(callerIdControls, configure),
};
