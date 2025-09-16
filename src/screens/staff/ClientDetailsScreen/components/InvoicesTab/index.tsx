import InfoCard from 'components/InfoCard';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import {
  selectClientBills,
  selectLoading,
} from 'containers/CurrentClient/slice/selectors';
import useTheme from 'hooks/useTheme';
import React, { useEffect } from 'react';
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
import { useSelector } from 'react-redux';
import BookingCard from '../BookingsTab/BookingCard';

const InvoicesTab: React.FC<IActivityTabProps> = (props) => {
  const invoices = useSelector(selectClientBills);
  const loading = useSelector(selectLoading);

  const theme = useTheme();

  if (loading.clientBills) return <ActivityIndicator></ActivityIndicator>;

  return (
    <FlatList
      data={invoices}
      ListEmptyComponent={
        <ListEmptyComponent
          title="No invoices"
          description="Currently there is no invoices connected with this client"
        />
      }
      contentContainerStyle={{
        marginTop: theme.space.s,
        paddingBottom: theme.space.xxxxl,
      }}
      renderItem={({ item }) => (
        <BookingCard
          salon={item.salon}
          status={item.status}
          duration={item.duration}
          staffName={item.worker}
          title={item.title}
          time={item.make_date.slice(11)}
          date={item.make_date.slice(0, 10)}
        />
      )}
    />
  );
};
export interface IActivityTabProps {}
export default InvoicesTab;
