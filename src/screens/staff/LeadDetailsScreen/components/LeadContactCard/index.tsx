import { View, Text, TouchableOpacity, Linking } from 'react-native';
import React, { useEffect } from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import Avatar from 'components/Avatar';
import { selectLead } from 'containers/CurrentLead/slice/selectors';
import {
  getLeadAction,
  getLeadActivityAction,
  getLeadInterestsAction,
  getLeadQuotesAction,
  getStaffLeadsStatusAction,
} from 'containers/CurrentLead/slice/actions';
import CustomText from 'components/CustomText';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ActivityTab from '../ActivityTab';
import InterestsTab from '../InterestsTab';
import QuotesTab from '../QuotesTab';
import AboutTab from '../AboutTab';
import useLocationSlice from 'containers/Locations/slice';

const Tab = createMaterialTopTabNavigator();
const LeadContactCard: React.FC<ILeadContactCardProps> = (props) => {
  useLocationSlice();
  const dispatch = useDispatch();
  const styles = makeStyle();
  const theme = useTheme();
  const lead = useSelector(selectLead);

  useEffect(() => {
    if (lead) {
      dispatch(getLeadActivityAction({ id: lead.id }));
      dispatch(getLeadQuotesAction({ id: lead.client_id }));
    }
  }, [lead]);

  const handleAction = async (action: string, url: string) => {
    try {
      await Linking.openURL(url);
    } catch (e) {
      dispatch(
        showAlertAction({
          title: `Couldn't ${action} contact`,
          duration: 3000,
          gravity: 'top',
          type: 'warning',
        }),
      );
    }
  };

  return (
    <View style={styles.container}>
      <Avatar
        uri={lead?.avatar}
        title={`${lead?.name ? lead?.name[0] : ''}${
          lead?.surname ? lead?.surname[0] : ''
        }`}
        style={{ height: 50, width: 50 }}
      />
      <CustomText style={styles.clientName}>
        {`${lead?.name == null ? '' : lead?.name} ${
          lead?.surname == null ? '' : lead?.surname
        }`}
      </CustomText>
      <View style={styles.contactIconsContainer}>
        {lead?.phone ? (
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => {
              handleAction('call', `tel:${lead?.phone}`);
            }}>
            <Ionicons
              name="call-outline"
              style={styles.contactIcon}
              size={25}
            />
          </TouchableOpacity>
        ) : undefined}

        {lead?.email ? (
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => {
              handleAction('email', `mailto:${lead?.email}`);
            }}>
            <MaterialCommunityIcons
              name="email-outline"
              style={styles.contactIcon}
              size={25}
            />
          </TouchableOpacity>
        ) : undefined}

        {lead?.phone ? (
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => {
              handleAction('sms', `sms:${lead?.phone}`);
            }}>
            <Feather
              name="message-circle"
              style={styles.contactIcon}
              size={25}
            />
          </TouchableOpacity>
        ) : undefined}
      </View>
      <View>
        <Tab.Navigator
          sceneContainerStyle={{
            backgroundColor: theme.colors.background,
          }}
          screenOptions={{
            tabBarItemStyle: { width: 130, height: 60 },
            tabBarLabelStyle: { fontSize: 12 },
            tabBarStyle: {
              backgroundColor: theme.colors.background,
            },
            tabBarContentContainerStyle: {
              backgroundColor: theme.colors.background,
            },
            tabBarActiveTintColor: theme.colors.textColor,
            tabBarInactiveTintColor: '#f48fb1',
            tabBarScrollEnabled: true,
            lazy: true,
            lazyPreloadDistance: 1,
            lazyPlaceholder: () => <></>,
          }}>
          <Tab.Screen name={'Activity'} component={ActivityTab} />
          <Tab.Screen name={'About'} component={AboutTab} />
          <Tab.Screen name={'Interests'} component={InterestsTab} />
          <Tab.Screen name={'Quotes'} component={QuotesTab} />
        </Tab.Navigator>
      </View>
    </View>
  );
};

const makeStyle = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: theme.space.s,
  },
  clientName: {
    CustomTextAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    paddingTop: theme.space.s,
  },
  contactIconsContainer: {
    // width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  contactButton: {
    borderColor: theme.colors.primary,
    borderWidth: 1.5,
    borderRadius: 360,
    margin: theme.space.xs,
  },
  contactIcon: { padding: theme.space.xxs, color: theme.colors.primary },
}));

export interface ILeadContactCardProps {}
export default LeadContactCard;
