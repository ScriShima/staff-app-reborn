import React, { useEffect, useLayoutEffect } from 'react';
import {
  View,
  CustomTextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Text,
  ActivityIndicator,
} from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { selectClient } from 'containers/CurrentClient/slice/selectors';
import JSONTree from 'react-native-json-tree';
import useCurrentClientSlice from 'containers/CurrentClient/slice';
import Avatar from 'components/Avatar';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { showAlertAction } from 'providers/AlertsProvider/actions';

const Tab = createMaterialTopTabNavigator();

import ActivityTab from '../ActivityTab';
import AboutTab from '../AboutTab';
import BookingsTab from '../BookingsTab';
import InvoicesTab from '../InvoicesTab';
import FormsTab from '../FormsTab';
import SessionsTab from '../Sessions';
import InstallmentsTab from '../Installments';
import {
  getClientAction,
  getClientActivityAction,
  getClientBillsAction,
  getClientFormsAction,
  getClientInstallmentsAction,
  getClientSessionsAction,
} from 'containers/CurrentClient/slice/actions';
import {
  getAppointmentsAction,
  searchAppointmentsAction,
} from 'containers/AppointmentsList/slice/actions';
import { WebService } from 'containers/AppointmentsList/slice/constants';
import {
  selectAppointmentsList,
  selectLoading,
} from 'containers/AppointmentsList/slice/selectors';
import CustomText from 'components/CustomText';
import QuestionaireTab from '../QuestionaireTab';
import SketchTab from '../SketchTab';
import ConsultationPhotoTab from '../ConsultationPhotoTab';
import DocumentsTab from '../DocumentsTab';
import CorespondenceTab from '../CorespondenceTab';
import TreatmentPlansTab from '../TreatmentPlansTab';
import PrescriptionsTab from '../PrescriptionsTab';
import TasksTab from '../TasksTab';
import NotesTab from '../NotesTab';
import AudioNotesTab from '../AudioNotesTab';
import JobsLogTab from '../JobsLogTab';
import AccountsTab from '../AccountsTab';
import RejuvenationTab from '../RejuvenationTab';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

const ClientContactCard: React.FC<IClientContactCardProps> = (
  initialRoutenName,
  props,
) => {
  const initName = initialRoutenName;
  const dispatch = useDispatch();
  const styles = makeStyle();
  const theme = useTheme();
  const navigation = useNavigation();
  const client = useSelector(selectClient);

  const listData = useSelector(selectAppointmentsList);
  const clientFilteredListData = listData?.filter(
    (item) => item.client_id === client?.id,
  );

  console.log(clientFilteredListData);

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
  // useFocusEffect(
  //   React.useCallback(() => {
  //     navigation.setOptions({
  //       headerLeft: () => (
  //         <View
  //           style={{
  //             flexDirection: 'row',
  //             alignContent: 'center',
  //             alignItems: 'center',
  //             paddingLeft: theme.space.s,
  //           }}>
  //           <TouchableOpacity
  //             onPress={() => {
  //               navigation.goBack();
  //             }}>
  //             <Ionicons
  //               name={'arrow-back'}
  //               color={theme.colors.primary}
  //               size={25}
  //             />
  //           </TouchableOpacity>
  //           <CustomText style={styles.clientName}>Client Details</CustomText>
  //         </View>
  //       ),
  //       headerRight: () => (
  //         <CustomText style={styles.clientName}>
  //           {`${client?.name == null ? '' : client?.name} ${
  //             client?.surname == null ? '' : client?.surname
  //           }`}
  //         </CustomText>
  //       ),
  //       headerTitle: () => (
  //         <View>
  //           <View style={styles.contactIconsContainer}>
  //             {client?.phone ? (
  //               <TouchableOpacity
  //                 style={styles.contactButton}
  //                 onPress={() => {
  //                   handleAction('call', `tel:${client?.phone}`);
  //                 }}>
  //                 <Ionicons
  //                   name="call-outline"
  //                   style={styles.contactIcon}
  //                   size={25}
  //                 />
  //               </TouchableOpacity>
  //             ) : undefined}

  //             {client?.email ? (
  //               <TouchableOpacity
  //                 style={styles.contactButton}
  //                 onPress={() => {
  //                   handleAction('email', `mailto:${client?.email}`);
  //                 }}>
  //                 <MaterialCommunityIcons
  //                   name="email-outline"
  //                   style={styles.contactIcon}
  //                   size={25}
  //                 />
  //               </TouchableOpacity>
  //             ) : undefined}

  //             {client?.phone ? (
  //               <TouchableOpacity
  //                 style={styles.contactButton}
  //                 onPress={() => {
  //                   handleAction('sms', `sms:${client?.phone}`);
  //                 }}>
  //                 <Feather
  //                   name="message-circle"
  //                   style={styles.contactIcon}
  //                   size={25}
  //                 />
  //               </TouchableOpacity>
  //             ) : undefined}
  //           </View>
  //         </View>
  //       ),
  //     });
  //   }, []),
  // );
  useEffect(() => {
    if (client) {
      dispatch(getClientActivityAction({ id: client.id }));
      dispatch(getClientBillsAction({ id: client.id }));
      dispatch(getClientFormsAction({ id: client.id }));
      dispatch(getClientSessionsAction({ id: client.id }));
      dispatch(getClientInstallmentsAction({ id: client.id }));

      dispatch(searchAppointmentsAction({ match: client?.name }));
    }
  }, [client]);

  return (
    <View style={styles.container}>
      <Avatar
        uri={client?.avatar}
        title={`${client?.name ? client?.name[0] : ''}${
          client?.surname ? client?.surname[0] : ''
        }`}
        style={{ height: 50, width: 50 }}
      />
      <CustomText style={styles.clientName}>
        {`${client?.name == null ? '' : client?.name} ${
          client?.surname == null ? '' : client?.surname
        }`}
      </CustomText>
      <View style={styles.contactIconsContainer}>
        {client?.phone ? (
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => {
              handleAction('call', `tel:${client?.phone}`);
            }}>
            <Ionicons
              name="call-outline"
              style={styles.contactIcon}
              size={25}
            />
          </TouchableOpacity>
        ) : undefined}

        {client?.email ? (
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => {
              handleAction('email', `mailto:${client?.email}`);
            }}>
            <MaterialCommunityIcons
              name="email-outline"
              style={styles.contactIcon}
              size={25}
            />
          </TouchableOpacity>
        ) : undefined}

        {client?.phone ? (
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => {
              handleAction('sms', `sms:${client?.phone}`);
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
          initialRouteName={initName.initialRouteName}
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
          <Tab.Screen name={'Personal Details'} component={AboutTab} />
          <Tab.Screen name={'Activity'} component={ActivityTab} />
          <Tab.Screen name={'Questionaire'} component={QuestionaireTab} />
          <Tab.Screen name={'Sketch'} component={SketchTab} />
          <Tab.Screen
            name={'Consultation Photos'}
            component={ConsultationPhotoTab}
          />
          <Tab.Screen name={'Documents'} component={DocumentsTab} />
          <Tab.Screen name={'Consent form'} component={FormsTab} />
          <Tab.Screen name={'Rejuvenation'} component={RejuvenationTab} />

          <Tab.Screen name={'Corespondence'} component={CorespondenceTab} />
          <Tab.Screen name={'Treatment Plans'} component={TreatmentPlansTab} />
          <Tab.Screen name={'Prescriptions'} component={PrescriptionsTab} />
          <Tab.Screen name={'Tasks'} component={TasksTab} />
          <Tab.Screen name={'Notes'} component={NotesTab} />
          <Tab.Screen name={'Audio Notes'} component={AudioNotesTab} />
          <Tab.Screen name={'Jobs Log'} component={JobsLogTab} />
          <Tab.Screen name={'Accounts'} component={AccountsTab} />

          <Tab.Screen name={'Bookings'} component={BookingsTab} />
          <Tab.Screen name={'Invoices'} component={InvoicesTab} />
          <Tab.Screen name={'Sessions'} component={SessionsTab} />
          <Tab.Screen name={'Installments'} component={InstallmentsTab} />
        </Tab.Navigator>
      </View>
    </View>
  );
};

const makeStyle = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: theme.space.m,
  },
  clientName: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: theme.space.s,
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

export interface IClientContactCardProps {
  initialRouteName?: string;
}
export default ClientContactCard;
