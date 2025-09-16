import { View, Text, ActivityIndicator } from 'react-native';
import React from 'react';
import { useRoute } from '@react-navigation/native';
import useCurrentLeadSlice from 'containers/CurrentLead/slice';
import useTheme from 'hooks/useTheme';
import { useSelector } from 'react-redux';
import {
  selectLead,
  selectLoading,
} from 'containers/CurrentLead/slice/selectors';
import LeadCardComponent from 'containers/LeadsList/components/LeadCard';
import LeadContactCard from './components/LeadContactCard';
import useStaffListSlice from 'containers/StaffList/slice';

const LeadDetailsScreen: React.FC<ILeadDetailsScreenProps> = ({}) => {
  const route = useRoute();
  useCurrentLeadSlice();
  useStaffListSlice();
  const theme = useTheme();
  const lead = useSelector(selectLead);
  const loading = useSelector(selectLoading);
  console.log(lead?.id, 'LEAD ID');

  return (
    <>
      {loading.lead ? (
        <ActivityIndicator size="large" color={theme.colors.primary} />
      ) : (
        <LeadContactCard />
      )}
    </>
  );
};

export interface ILeadDetailsScreenProps {}

export default LeadDetailsScreen;
