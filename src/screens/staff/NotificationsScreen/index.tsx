import React, { useEffect, useState } from 'react';
import {
  View,
  Image,
  Share,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { fontSizes } from 'theme';
import { ActionButton } from 'components/ActionButton';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlatList } from 'react-native-gesture-handler';
import { loadState } from 'utils/localStorage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNotificationContainerSlice } from 'containers/NotificationsContainer/slice';
import { NotificationContainerState } from 'containers/NotificationsContainer/slice/types';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { getLeadAction } from 'containers/CurrentLead/slice/actions';
import useLeadsListSlice from 'containers/LeadsList/slice';
import useCurrentLeadSlice from 'containers/CurrentLead/slice';
import { useNavigationProviderSlice } from 'providers/NavigationProvider';

const NotificationsScreen: React.FC<INotificationsScreenProps> = ({}) => {
  const user: any = useSelector(selectUser);
  useLeadsListSlice();
  useCurrentLeadSlice();
  const { actions: navigationActions, selectors: navigationSelectors } =
    useNavigationProviderSlice();
  const theme = useTheme();
  const styles = makeStyles();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { actions: notificationsActions, selectors: notificationSelectors } =
    useNotificationContainerSlice();
  const notifications = useSelector(
    notificationSelectors.notifications,
  ) as NotificationContainerState['notifications'];
  const loading = useSelector(
    notificationSelectors.loading,
  ) as NotificationContainerState['loading'];
  console.log(notifications, user.reference_data?.id);
  useEffect(() => {
    dispatch(
      notificationsActions.getMyNotifications({
        staff_id: user.reference_data?.id,
      }),
    );
    // loadState('notifications').then((res) => setNotifications(res));
  }, []);

  console.log(notifications);

  const handleNotificationPress = (item: any) => {
    switch (item.item_type) {
      case 'appointment':
        navigation.navigate(
          SCREENS.BOOKING_DETAILS as never,
          {
            bookingId: item.item_id,
          } as never,
        );
        break;
      case 'task':
        navigation.navigate(SCREENS.TASKS as never, {});
        break;
      case 'lead':
        console.log(item.item_id);
        dispatch(getLeadAction({ id: item.item_id }));
        navigation.navigate(
          SCREENS.LEAD_DETAILS as never,
          {
            id: item.item_id,
          } as never,
        );
        break;
      case 'email':
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.NEWS_FEED as never,
            params: { initialRouteName: 'Received Email' },
          }),
        );
        break;

      case 'sms':
        dispatch(
          navigationActions.navigate({
            screen: SCREENS.NEWS_FEED as never,
            params: { initialRouteName: 'Received SMS' },
          }),
        );
        break;
    }
  };

  function RenderItems(item, index) {
    return (
      <TouchableOpacity
        style={styles.RenderBox}
        onPress={() => handleNotificationPress(item)}>
        <View style={styles.TitleMainView}>
          <View style={styles.TitleSubView}>
            <Text style={{ marginHorizontal: theme.space.s }}>
              {item.subject}
            </Text>
          </View>

          {item.date_added && (
            <Text
              style={{
                marginHorizontal: theme.space.s,
                color: theme.colors.inactiveTintColor,
              }}>
              {item.date_added}
            </Text>
          )}
        </View>
        <Text
          style={{
            paddingHorizontal: theme.space.xl,
            marginTop: theme.space.xxs,
            fontSize: theme.fontSizes.large,
          }}>
          {item.message}
        </Text>
        <View style={styles.HorizontalBar} />
      </TouchableOpacity>
    );
  }
  return (
    <SafeAreaView style={styles.safe}>
      {/* <NotificationHeader
        Name={t('NOTI')}
        navigation={() => props.navigation.goBack()}
        icon={true}
      /> */}
      <FlatList
        scrollEnabled
        ListEmptyComponent={
          <>
            {loading.getMyNotifications ||
              (!notifications?.length && (
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginVertical: 100,
                  }}>
                  <MaterialIcons
                    name="notifications-paused"
                    size={75}
                    color={theme.colors.secondary}
                  />
                  <FormattedMessage
                    style={{
                      fontWeight: '700',
                      fontSize: theme.fontSizes.medium,
                      textAlign: 'center',
                      width: '60%',
                    }}
                    {...messages.noNotifications}></FormattedMessage>
                </View>
              ))}
          </>
        }
        data={notifications}
        keyExtractor={(value, index) => index.toString()}
        renderItem={({ item, index }) => RenderItems(item, index)}
      />

      {loading.getMyNotifications && (
        <ActivityIndicator size={'large'}></ActivityIndicator>
      )}
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
  RenderBox: {
    borderBottomcolor: theme.colors.textColor,
    paddingVertical: theme.space.xxs,
  },
  TitleMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.space.s,
  },
  TitleSubView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  HorizontalBar: {
    borderWidth: 0.5,
    borderColor: '#00000050',
    width: '90%',
    alignSelf: 'center',
    marginTop: theme.space.s,
  },
  NewEraMainView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.space.s,
    justifyContent: 'space-between',
    marginVertical: theme.space.xxs,
  },
  img: {
    width: theme.space.s,
    height: theme.space.s,
  },
  text: {
    width: '70%',
    alignSelf: 'center',
    color: theme.colors.inactiveTintColor,
  },
  safe: {},
  time: {
    color: theme.colors.inactiveTintColor,
  },
  notiImage: { width: '27%', height: theme.space.s, borderRadius: 10 },
}));
export interface INotificationsScreenProps {}
export default NotificationsScreen;
