import React, { useState, useEffect } from 'react';
import ListItem from './components/ListItem';
import { translate } from 'i18n';
import messages from '../messages';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Licenses = ['2', '3'];

export const SelectItem = () => {
  const navigation = useNavigation();
  const [license, setLicense] = useState('');

  const getLicense = async () => {
    const lic = await AsyncStorage.getItem('@license_id');
    setLicense(lic.toString());
  };

  useEffect(() => {
    getLicense();
  });

  const navigateToProductsList = () => {
    navigation.navigate('AddProductCategories', {
      screentoBackTo: 'PublicBookingAddNewSale',
    });
  };

  const navigateToServicesList = () => {
    navigation.navigate('SelectServiceCategory', {
      screentoBackTo: 'PublicBookingAddNewSale',
    });
  };

  const navigateToCoursesList = () => {
    navigation.navigate('CoursesMainList', {
      screentoBackTo: 'PublicBookingAddNewSale',
    });
  };

  const navigateToMembershipsList = () => {
    navigation.navigate('MembershipsMainList', {
      screentoBackTo: 'PublicBookingAddNewSale',
    });
  };

  return (
    <View>
      <View style={{ flex: 1, paddingHorizontal: 12 }}>
        <ListItem
          label={translate(messages.product.scope, messages.product.options)}
          onPress={navigateToProductsList}
        />
        <ListItem
          label={translate(messages.services.scope, messages.services.options)}
          onPress={navigateToServicesList}
        />
        {Licenses.includes(license) && (
          <>
            <ListItem
              label={translate(
                messages.packages.scope,
                messages.packages.options,
              )}
              onPress={navigateToCoursesList}
            />
            <ListItem
              label={translate(
                messages.Memberships.scope,
                messages.Memberships.options,
              )}
              onPress={navigateToMembershipsList}
            />
          </>
        )}
      </View>
    </View>
  );
};

export default SelectItem;
