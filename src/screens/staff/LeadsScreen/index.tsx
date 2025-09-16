import { View, Text } from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import LeadsList from 'containers/LeadsList';

const LeadsScreen: React.FC<ILeadsScreenProps> = (props) => {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <LeadsList />
    </View>
  );
};

export interface ILeadsScreenProps {}
export default LeadsScreen;
