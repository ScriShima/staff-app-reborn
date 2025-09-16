import React from 'react';
import { SafeAreaView } from 'react-native';
// import ServicesListComponent from 'containers/ServicesList/components/ServicesList';
import ServicesListContainer from 'containers/ServicesList';
import useTheme from 'hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';

const ServicesScreen: React.FC<IServicesScreenProps> = ({}) => {
  const theme = useTheme();
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ServicesListContainer
        onServiceSelected={(service) => {
          navigation.navigate(SCREENS.ADD_SERVICES, {
            item: service,
            fromOpen: 'edit',
          });
        }}
      />
    </SafeAreaView>
  );
};
export interface IServicesScreenProps {}
export default ServicesScreen;
