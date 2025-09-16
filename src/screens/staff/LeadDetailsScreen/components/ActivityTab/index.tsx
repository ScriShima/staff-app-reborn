import { View, Text, ActivityIndicator } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import {
  selectLeadActivity,
  selectLoading,
} from 'containers/CurrentLead/slice/selectors';
import { FlatList } from 'native-base';
import useTheme from 'hooks/useTheme';
import InfoCard from 'components/InfoCard';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';

const ActivityTab: React.FC<IActivityTabProps> = (props) => {
  const leadActivity = useSelector(selectLeadActivity);
  const loading = useSelector(selectLoading);
  const theme = useTheme();
  console.log(leadActivity, 'leadActivity');

  if (loading.leadActivity) return <ActivityIndicator></ActivityIndicator>;

  return (
    <FlatList
      contentContainerStyle={{
        marginTop: theme.space.s,
        paddingBottom: 180,
      }}
      ListEmptyComponent={
        <ListEmptyComponent
          title="No Activity"
          description="Currently there is no activity connected with this client"
        />
      }
      data={leadActivity}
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
