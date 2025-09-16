import { Platform } from 'react-native';
import moment from 'moment';
import RNCalendarEvents from 'react-native-calendar-events';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { request } from 'utils';

async function getCalendarId() {
  const permission = await RNCalendarEvents.checkPermissions(false);
  if (permission !== 'authorized') {
    await RNCalendarEvents.requestPermissions(false);
  }
  const calendars = await RNCalendarEvents.findCalendars();
  let calendarId = calendars.find(
    (c) => c.title === 'ClinicSoftware' && c.source === 'ClinicSoftware',
  )?.id;
  if (!calendarId) {
    calendarId = await RNCalendarEvents.saveCalendar({
      title: 'ClinicSoftware',
      color: '#0275ce',
      entityType: 'event',
      name: 'ClinicSoftware',
      accessLevel: 'freebusy',
      ownerAccount: 'ClinicSoftware',
      source: {
        name: 'ClinicSoftware',
        isLocalAccount: true,
      },
    });
  }
  return calendarId;
}

async function cleanEvents(calendarId: string) {
  const deleteStart = moment().toISOString();
  const deleteEnd = moment().add(1, 'year').toISOString();
  const eventsToBeDeleted = await RNCalendarEvents.fetchAllEvents(
    deleteStart,
    deleteEnd,
    [calendarId],
  );
  eventsToBeDeleted.forEach(({ id }) => RNCalendarEvents.removeEvent(id));
}

async function syncCalendar() {
  const calendarId = await getCalendarId();
  await cleanEvents(calendarId);
  const { data } = await request.runAction('get_appointments', {
    date_start: moment().format('YYYY-MM-DD'),
    date_end: moment().add(180, 'days').format('YYYY-MM-DD'),
    offset: 0,
    limit: 10,
  });
  let newData = data.map((obj: any[]) =>
    obj.filter((e: { status: string }) => {
      return e.status !== 'canceled';
    }),
  );
  const addPromises = await newData.map(
    async (event: {
      date: any;
      time: any;
      duration: moment.DurationInputArg1;
      title: string;
      salon_name: any;
      client_name: string;
      url: any;
      notes: any;
    }) => {
      const startDate = moment(
        `${event.date} ${event.time}`,
        'YYYY-MM-DD HH:mm:ss',
      );
      const endDate = moment(startDate).add(event.duration, 'minutes');
      await RNCalendarEvents.saveEvent(event.title, {
        title: event.title,
        calendarId: calendarId,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        location: event.salon_name || '',
        attendees: [
          {
            firstName: `${event.client_name ? event.client_name + ' ' : ''}${
              event.client_name || ''
            }`,
            url: event.url || '',
          },
        ],
        [Platform.OS === 'android' ? 'description' : 'notes']:
          event.notes || '',
      });
    },
  );

  await Promise.all(addPromises);
}

async function shouldSync() {
  const hash = await AsyncStorage.getItem('@appointments_hash');
  const {
    data: { hash: remoteHash },
  } = await request.runAction('get_appointments_hash', {});

  console.info(
    '[Services > Sync > Calendar] Checking hashes!',
    hash,
    remoteHash,
  );

  if (!hash || hash !== remoteHash) {
    console.info(
      '[Services > Sync > Calendar] Hash has changed, proceed with sync.',
    );
    await AsyncStorage.setItem('@appointments_hash', remoteHash);
    return true;
  }

  console.info(
    "[Services > Sync > Calendar] Hash hasn't changed, sync stopped.",
  );
  return false;
}

async function canStart() {
  let calendarPermission = await RNCalendarEvents.checkPermissions(false);
  return calendarPermission === 'authorized';
}

async function isEnabled() {
  const hasPermissions = await canStart();
  if (!hasPermissions) {
    return false;
  }
  const value = await AsyncStorage.getItem('@calendar_sync');
  return !!value;
}

async function sync() {
  const enabled = await isEnabled();
  const shouldSyncContacts = await shouldSync();
  if (enabled && shouldSyncContacts) {
    await syncCalendar();
  }
}

async function enable() {
  try {
    let calendarPermission = await RNCalendarEvents.requestPermissions(false);
    if (calendarPermission === 'authorized') {
      await AsyncStorage.setItem('@calendar_sync', 'calendar_sync');
      return true;
    }
    return false;
  } catch (err) {
    console.warn(err);
    return false;
  }
}

async function disable() {
  await AsyncStorage.removeItem('@calendar_sync');
}

export default sync;

export const calendarControls = { enable, disable, isEnabled };
