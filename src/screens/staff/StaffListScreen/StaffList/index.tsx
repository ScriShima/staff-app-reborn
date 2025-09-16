import { View, TextInput, Platform } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import StaffListContainer from 'containers/StaffList';
import { ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectLoading,
  selectStaffList,
} from 'containers/StaffList/slice/selectors';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { getStaffAction } from 'containers/StaffList/slice/actions';
import { FlatList } from 'react-native';
import StaffMemberComponent from 'containers/AppointmentsList/components/StaffMember';
import useTheme from 'hooks/useTheme';
import IconComponent from 'components/IconComponent/IconComponent';
import { translate } from 'i18n';
import messages from '../messages';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useFocusEffect } from '@react-navigation/native';
import { getLocationAction } from 'containers/Locations/slice/actions';
import { selectLocations } from 'containers/Locations/slice/selectors';
import useLocationSlice from 'containers/Locations/slice';

export default function StaffList({
  onPress,
}: {
  onPress?: (item: any) => void;
}) {
  useLocationSlice();
  const dispatch = useDispatch();
  const staffList = useSelector(selectStaffList);
  const loading = useSelector(selectLoading);
  const user = useSelector(selectUser);
  const theme = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [showedClients, setShowedClients] = useState(staffList);
  console.log(staffList, 'STAFF LIST');
  const styles = makeStyles();
  useFocusEffect(
    React.useCallback(() => {
      if (user && user.reference_data) {
        dispatch(getStaffAction({}));
        filterClients('');
      }
    }, [user]),
  );

  dispatch(getLocationAction({}));

  useEffect(() => {
    if (!loading) filterClients('');
  }, [loading]);

  const phoneInclude = (phone: string, str: string) => {
    const onlyDigitStr = str.replace(/\D/g, '');
    const onlyDigitPhone = phone.replace(/\D/g, '');
    if (onlyDigitStr === '') {
      return false;
    }

    return onlyDigitPhone.includes(onlyDigitStr);
  };

  const filterClients = useCallback(
    (text) => {
      if (text === '') {
        setShowedClients(staffList);
        return;
      }

      const formattedText = text.toLowerCase(); // Just for easy matching

      const textWithNoSpace = formattedText.replace(' ', '');

      let filteredClients = staffList.filter(
        (c) =>
          c.full_name?.toLowerCase().startsWith(textWithNoSpace) ||
          c.nickname?.toLowerCase().startsWith(textWithNoSpace) ||
          c.email?.toLowerCase().startsWith(textWithNoSpace) ||
          (!!c.phone && phoneInclude(c.phone, textWithNoSpace)),
      );

      const nameAndSurnameSearch = text.split(' ');

      if (
        nameAndSurnameSearch.length > 1 &&
        nameAndSurnameSearch[1].length > 0
      ) {
        filteredClients = staffList.filter(
          (c) =>
            c.name?.toLowerCase().startsWith(nameAndSurnameSearch[0]) &&
            c?.surname.toLowerCase().startsWith(nameAndSurnameSearch[1]),
        );
      }

      setShowedClients(filteredClients);
    },
    [staffList, phoneInclude],
  );
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.searchContainer}>
        <IconComponent iconSet="Feather" name="search" size={20} />
        <TextInput
          style={{ color: theme.colors.textColor }}
          onChangeText={filterClients}
          onEndEditing={() => setIsLoading(true)}
          onBlur={() => setIsLoading(true)}
          placeholderTextColor={theme.colors.contrast}
          placeholder={translate(
            messages.searchBy.scope,
            messages.searchBy.options,
          )}
        />
      </View>
      <StaffListContainer />
      {loading ? (
        <ActivityIndicator
          style={{ marginTop: theme.space.s }}
          size="large"
          color="blue"
        />
      ) : (
        <FlatList
          data={showedClients?.filter((item) => item.state != 'inactive')}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            return (
              <>
                <StaffMemberComponent
                  id={item.id}
                  avatar={item.avatar}
                  full_name={item.full_name}
                  email={item.email}
                  phone={item.phone}
                  salon={item.salon}
                  onPressStaffMember={() => !!onPress && onPress(item)}
                  selected={false}
                />
              </>
            );
          }}
        />
      )}
    </View>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  searchContainer: {
    marginTop: 10,
    borderRadius: 4,
    marginHorizontal: theme.space.s,
    backgroundColor: theme.colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    paddingVertical: Platform.OS === 'ios' ? theme.space.s : 0,
    elevation: 6,
  },
}));
