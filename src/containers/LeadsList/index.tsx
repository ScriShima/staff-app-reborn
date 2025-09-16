import { View, Text, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import {
  findFocusedRoute,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import { selectLeadsList, selectLoading } from './slice/selectors';
import {
  getLeadAction,
  getLeadInterestsAction,
  getLeadSuccessAction,
  getStaffLeadsStatusAction,
} from 'containers/CurrentLead/slice/actions';
import SearchComponent from './components/SearchComponent';
import { RoundButton } from 'components/RoundButton';
import IconComponent from 'components/IconComponent/IconComponent';
import CustomText from 'components/CustomText';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import LeadsListComponent from './components/LeadsListComponent';
import { key } from 'providers/ThemeProvider/constants';
import { SCREENS } from 'navigators/constants';
import FloatingAddButton from 'components/FloatingAddButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useLeadsListSlice from './slice';
import { getLeadsAction, getLeadsSearchAction } from './slice/actions';
import useCurrentLeadSlice from 'containers/CurrentLead/slice';
import { getLocationAction } from 'containers/Locations/slice/actions';
import { getStaffAction } from 'containers/StaffList/slice/actions';
import useLocationSlice from 'containers/Locations/slice';
import useStaffListSlice from 'containers/StaffList/slice';

const LeadsList = ({
  onPress,
  multipleChoose,
}: {
  multipleChoose: boolean;
  onPress?: (item: any) => void;
}) => {
  useLeadsListSlice();
  useCurrentLeadSlice();
  useLocationSlice();
  useStaffListSlice();
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const navigation = useNavigation();
  const [keyword, setKeyword] = useState('');
  const loading = useSelector(selectLoading);
  const leads = useSelector(selectLeadsList);
  useFocusEffect(
    React.useCallback(() => {
      dispatch(getLeadsAction({ firstPage: true }));
    }, []),
  );

  const handleSearch = () => {
    if (keyword === '') {
      dispatch(getLeadsAction({ firstPage: true }));
    } else {
      dispatch(
        getLeadsSearchAction({
          search: keyword,
          firstPage: true,
          limit: 10,
        }),
      );
    }
  };

  useEffect(() => {
    dispatch(getLocationAction({}));
    dispatch(getStaffAction({}));
    dispatch(getStaffLeadsStatusAction({}));
    dispatch(getLeadInterestsAction({ only_treatments_interest_value: 1 }));
  }, []);

  return (
    <>
      <View style={{ backgroundColor: theme.colors.background }}>
        <SearchComponent
          onBlur={handleSearch}
          onChangeText={(text: any) => {
            setKeyword(text);
            if (text === '') {
              dispatch(getLeadsAction({ firstPage: true }));
            }
          }}
          value={keyword}
        />
        {/* <RoundButton
          style={{
            marginHorizontal: theme.space.s,
            padding: theme.space.xs,
          }}
          title='Sync contacts'
          onPress={syncContacts}></RoundButton> */}
        <View
          style={{
            padding: theme.space.s,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <IconComponent
            style={{ marginRight: theme.space.s }}
            name={'person'}
            iconSet="Ionicons"
            size={20}
          />
          <CustomText>Loaded contacts amount - {leads?.length}</CustomText>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={theme.colors.primary}
            style={{ height: '100%', width: '100%' }}
          />
        ) : (
          <View style={styles.container}>
            <LeadsListComponent
              multipleChoose={multipleChoose}
              keyword={keyword}
              onLeadPress={(item: any) => {
                if (onPress) return onPress(item);
                dispatch(getLeadAction({ id: item.id }));
                console.log(
                  item.id,
                  'ITEM ID ------------------------------------',
                );
                navigation.navigate(
                  SCREENS.LEAD_DETAILS as never,
                  {
                    id: item.id,
                  } as never,
                );
              }}
            />
          </View>
        )}
      </View>
      <FloatingAddButton
        onPress={async () => {
          dispatch(getLeadSuccessAction(null));
          await AsyncStorage.setItem('@infoData', '');
          await AsyncStorage.setItem('@AddressData', '');
          navigation.navigate(SCREENS.LEAD_EDIT_CONTACT_CARD as never, {
            addLead: 'addLead',
          });
        }}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
  },
  contactCard: {
    backgroundColor: theme.colors.background,
    borderColor: 'black',
  },
}));

export default LeadsList;
