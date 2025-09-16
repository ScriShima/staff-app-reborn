import { yupResolver } from '@hookform/resolvers/yup';
import {
  selectClient,
  selectClientActivity,
  selectLoading,
} from 'containers/CurrentClient/slice/selectors';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  Text,
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { useSelector } from 'react-redux';
import ControlledTextInput from 'components/ControlledTextInput';
import useTheme from 'hooks/useTheme';
import InfoCard from 'components/InfoCard';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';

const ActivityTab: React.FC<IActivityTabProps> = (props) => {
  const clientActivity = useSelector(selectClientActivity);
  const loading = useSelector(selectLoading);
  const theme = useTheme();

  if (loading.clientActivity) return <ActivityIndicator></ActivityIndicator>;

  return (
    <FlatList
      contentContainerStyle={{
        marginTop: theme.space.s,
        paddingBottom: 180,
      }}
      ListEmptyComponent={
        <ListEmptyComponent
          title="No activities"
          description="Currently there is no activities connected with this client"
        />
      }
      data={clientActivity}
      renderItem={({ item }) => (
        <InfoCard
          disabled
          title={item.activity_title}
          supTitle={item.data.description}></InfoCard>
      )}
      style={{
        paddingHorizontal: theme.space.s,
      }}></FlatList>
  );
};
export interface IActivityTabProps {}
export default ActivityTab;
