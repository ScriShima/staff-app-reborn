import InfoCard from 'components/InfoCard';
import AppointmentsList from 'containers/AppointmentsList';
import { getAppointmentsAction } from 'containers/AppointmentsList/slice/actions';
import { WebService } from 'containers/AppointmentsList/slice/constants';
import {
  selectAppointmentsList,
  selectLoading,
} from 'containers/AppointmentsList/slice/selectors';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import BookingCard from './BookingCard';
import useTheme from 'hooks/useTheme';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { selectClient } from 'containers/CurrentClient/slice/selectors';
import { request } from 'utils';

const BookingsTab: React.FC<IActivityTabProps> = () => {
  const theme = useTheme();

  const client = useSelector(selectClient);
  const [bookings, setBookings] = useState([]);
  const [loadingBooking, setLoadingBooking] = useState(true);

  useEffect(() => {
    async function start() {
      const {
        data: { data: dataBookings },
      } = await request.runAction('get_appointments', {
        client_id: client.id,
      });
      setLoadingBooking(false);
      setBookings(dataBookings);
    }

    start();
  }, []);

  if (loadingBooking)
    return (
      <ActivityIndicator style={{ marginTop: theme.space.s }} size={'large'} />
    );
  return (
    <FlatList
      ListEmptyComponent={
        <ListEmptyComponent
          title="No bookings"
          description="Currently there is no bookings connected with this client"
        />
      }
      contentContainerStyle={{
        marginTop: theme.space.s,
        paddingBottom: theme.space.xxxxl,
      }}
      data={bookings}
      renderItem={({ item }) => (
        <BookingCard
          onPress={() => {}}
          status={item.status}
          duration={item.duration}
          staffName={item.staff_nickname}
          title={item.title}
          time={item.time}
          date={item.date}
        />
      )}
    />
  );
};
export interface IActivityTabProps {}
export default BookingsTab;
