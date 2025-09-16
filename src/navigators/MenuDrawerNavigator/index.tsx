import React, { useEffect, useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { translate } from 'i18n';

import { DrawerContent } from './components/DrawerContent';

import { NAVIGATORS, SCREENS } from 'navigators/constants';
import BookingsScreen from 'screens/staff/BookingsScreen';
import ContactsScreen from 'screens/staff/ContactsScreen';
import NewsFeedScreen from 'screens/staff/NewsFeedScreen';
import TodayScreen from 'screens/staff/Today';
import { createStackNavigator } from '@react-navigation/stack';
import AddAppointmentScreen from 'screens/staff/Appointment/AddAppointmentScreen';
import UpdateAppointmentScreen from 'screens/staff/Appointment/UpdateAppointmentScreen';
import BookingDetailsScreen from 'screens/staff/BookingDetailsScreen';
import ClientDetailsScreen from 'screens/staff/ClientDetailsScreen';
import messages from 'navigators/messages';
import StaffListScreen from 'screens/staff/StaffListScreen';
import ServicesScreen from 'screens/staff/ServicesScreen';
import AddClientScreen from 'screens/staff/AddClientScreen';
import InfoScreen from 'screens/staff/InfoScreen';
import AddressDetailsScreen from 'screens/staff/AddressDetailsScreen';
import CheckoutScreen from 'screens/staff/CheckoutScreen';
import InventoryScreen from 'screens/staff/Inventory';
import PaymentScreen from 'screens/staff/PaymentScreen';
import CancelAppointmentScreen from 'screens/staff/Appointment/CancelAppointmentScreen';
import TaskListScreen from 'screens/staff/TaskListScreen';
import TasksFilterComponent from 'screens/staff/TaskListScreen/components/TasksFilter';
import AddTaskScreen from 'screens/staff/AddTaskScreen';
import { useSelector } from 'react-redux';
import { selectCurrentTask } from 'containers/CurrentTask/slice/selectors';
import AddBusyTimeScreen from 'screens/staff/AddBusyTimeScreen';
import GoogleWebView from 'screens/public/GoogleWebView';
import { TouchableOpacity, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import JSONTree from 'react-native-json-tree';
import SettingsScreen from 'screens/staff/SettingsScreen';
import MeetingComponent from 'screens/staff/MeetingsScreen/MeetingsComponent';
import JoinScreen from 'screens/staff/JoinScreen';
import MeetingScreen from 'screens/staff/MeetingScreen';
import { ModalOk } from 'components/ModalOk/ModalOk';
import MeetingChat from 'screens/staff/MeetingScreen/MeetingChat';
import NotificationsScreen from 'screens/staff/NotificationsScreen';
import PassportVerificationScreen from 'screens/staff/PassportVerificationScreen';
import RefferalScreen from 'screens/staff/RefferalScreen';
import ReviewsScreen from 'screens/staff/Reviews';
import Reports from 'screens/staff/Reports';
import SelectDate from 'screens/staff/Reports/SelectDate';
import IconComponent from 'components/IconComponent/IconComponent';
import ReviewsDetailsScreen from 'screens/staff/Reviews/ReviewDetails';
import StaffConsentFormContactsList from 'screens/staff/ConsentForms/List';
import ConsentForm from 'screens/staff/ConsentForms/WebView';
import StaffShifts from 'screens/staff/StaffShifts';
import StaffServices from 'screens/staff/StaffServices';
import SalonScreen from 'screens/staff/Salon';
import SalonWorkTimeScreen from 'screens/staff/Salon/SalonOpenTime';
import WebViewScreen from 'screens/staff/WebViewScreen';
import TopUpCredits from 'screens/staff/TopUpCredits';
import TopUpScreen from 'screens/staff/TopUpScreen';
import BlastScreen from 'screens/staff/BlastScreen';
import EditReminderMessage from 'screens/staff/BookingDetailsScreen/components/BookingDetails/EditReminderMessage';
import HelperCenterScreen from 'screens/staff/HelperCenter';
import ContactSupportScreen from 'screens/staff/ContactSupport';
import Setup from 'screens/staff/Setup';
import ServiceAdd from 'containers/ServicesList/ServiceAdd';
import AddNewSale from 'screens/staff/AddNewSale';
import SelectItem from 'screens/staff/AddNewSale/SelectItem';
import ServiceList from 'screens/staff/SelectService';
import PaymentMethod from 'screens/staff/AddNewSale/PaymentMethod';
import SaleInvoice from 'screens/staff/SaleInvoice';
import InventoryProductAddEdit from 'screens/staff/Inventory/AddEdit';
import AddCategory from 'containers/ServicesList/AddCategory';
import ChooseBuyingList from 'screens/staff/ChooseBuyingList';
import AddEditResourceCategory from 'screens/staff/Setup/Account/SetupResCategories/Edit';
import { AddEditResource } from 'screens/staff/Setup/Account/SetupResources/Edit';
import ResourcesList from 'screens/staff/Setup/Account/SetupResources';
import ResourceCatList from 'screens/staff/Setup/Account/SetupResCategories';
import SetupBillingDetails from 'screens/staff/Setup/Account/SetupBillingDetails';
import SetupCardProcessing from 'screens/staff/Setup/Account/SetupCardProcessing';
import Wallet from 'screens/staff/Setup/Account/SetupWallet';
import SetupWalletList from 'screens/staff/Setup/Account/SetupWallet/List';
import EditClientAccountBalance from 'screens/staff/Setup/Account/SetupWallet/Edit';
import PublicBookingAppointmentEditSelectClient from 'screens/staff/Reports/SelectClient';
import StaffSetupAppSync from 'screens/staff/Setup/App/Sync';
import ContactsList from 'containers/ContactsList';
import ContactsListScreen from 'screens/staff/ContactsListScreen';
import RejuvenationList from 'screens/staff/Rejuvenation/List';
import Rejuvenation from 'screens/staff/Rejuvenation/WebView';
import LeadsScreen from 'screens/staff/LeadsScreen';
import LeadDetailsScreen from 'screens/staff/LeadDetailsScreen';
import EditLeadContactCard from 'screens/staff/LeadDetailsScreen/components/EditLeadCard';
import SelectInterestsScreen from 'components/SelectInterests';
import AddLeadScreen from 'screens/staff/AddLeadScreen';
import DrawingScreen from 'screens/staff/DrawingScreen';
import CompareScreen from 'screens/staff/CompareScreen';
import CoursesMainList from 'screens/staff/Courses/CoursesMainList';
import coursesScreen from 'screens/staff/CoursesScreen';
import CoursesScreen from 'screens/staff/CoursesScreen';
import CourseModule from 'screens/staff/CoursesScreen/CoursesModules';
import CoursesCategory from 'screens/staff/CoursesScreen/CourseCategory';
import EditProductScreen from 'screens/staff/Inventory/EditProdutScreen';
import EditServicesScreen from 'containers/ServicesList/components/Service/EditServicesScreen';

const Drawer = createDrawerNavigator();

const Stack = createStackNavigator();

export const DefaultStackNavigator = () => {
  const currentTask = useSelector(selectCurrentTask);
  const navigation = useNavigation();
  const theme = useTheme();
  const BackIcon = ({ color }) => {
    return (
      <TouchableOpacity
        style={{ padding: theme.space.s }}
        onPress={() => navigation.goBack()}>
        <Ionicons name={'arrow-back'} color={color} size={25} />
      </TouchableOpacity>
    );
  };
  const screenOptions = {
    cardStyle: {
      backgroundColor: theme.colors.background,
    },

    headerStyle: {
      backgroundColor: theme.colors.background,
      ...theme.defaultShadow,
    },
    headerTitleStyle: { color: theme.colors.textColor },
    headerLeft: (props) => {
      return (
        <TouchableOpacity
          style={{ padding: theme.space.s }}
          onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else navigation.navigate(NAVIGATORS.MENU, {});
          }}>
          <Ionicons
            name={'arrow-back'}
            color={theme.colors.textColor}
            size={25}
          />
        </TouchableOpacity>
      );
    },
    // ...TransitionPresets.SlideFromRightIOS,
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerLeft: () => <BackIcon color={theme.colors.primary} />,
        cardStyle: {
          backgroundColor: theme.colors.background,
        },
        headerStyle: {
          backgroundColor: theme.colors.background,
          ...theme.defaultShadow,
        },
        headerTitleStyle: { color: theme.colors.textColor },
      }}>
      <Stack.Screen
        options={{ headerShown: false }}
        key={NAVIGATORS.MENU}
        name={NAVIGATORS.MENU}
        component={DrawerNavigator}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.reviewDetails.scope,
            messages.reviewDetails.options,
          ),
        }}
        key={SCREENS.REVIEW_DETAIL}
        name={SCREENS.REVIEW_DETAIL}
        component={ReviewsDetailsScreen}
      />
      <Stack.Screen
        key={SCREENS.BOOKING_DETAILS}
        name={SCREENS.BOOKING_DETAILS}
        component={BookingDetailsScreen}
        options={{
          title: translate(
            messages.bookingDetails.scope,
            messages.bookingDetails.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.EDIT_REMINDER_MESSAGE}
        name={SCREENS.EDIT_REMINDER_MESSAGE}
        component={EditReminderMessage}
        options={{
          title: translate(
            messages.editReminderMessage.scope,
            messages.editReminderMessage.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.INVENTORY_PRODUCT_ADD_EDIT}
        name={SCREENS.INVENTORY_PRODUCT_ADD_EDIT}
        component={InventoryProductAddEdit}
        options={({ route }) => ({
          title:
            route.params?.type === 'edit'
              ? translate(
                  messages.InventoryProductEdit.scope,
                  messages.InventoryProductEdit.options,
                )
              : translate(
                  messages.InventoryProductAddEdit.scope,
                  messages.InventoryProductAddEdit.options,
                ),
        })}
      />
      <Stack.Screen
        key={SCREENS.EDIT_PRODUCT_SCREEN}
        name={SCREENS.EDIT_PRODUCT_SCREEN}
        component={EditProductScreen}
        options={{
          title: translate(
            messages.InventoryProductEdit.scope,
            messages.InventoryProductEdit.options,
          ),
        }}
      />

      <Stack.Screen
        key={SCREENS.SALE_INVOICE}
        name={SCREENS.SALE_INVOICE}
        component={SaleInvoice}
        options={{
          title: translate(
            messages.saleInvoice.scope,
            messages.saleInvoice.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.STAFF_SHIFTS}
        name={SCREENS.STAFF_SHIFTS}
        component={StaffShifts}
        options={{
          title: translate(
            messages.StaffShifts.scope,
            messages.StaffShifts.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.SALON_WORK_TIME}
        name={SCREENS.SALON_WORK_TIME}
        component={SalonWorkTimeScreen}
        options={{
          title: translate(
            messages.SalonWorkTime.scope,
            messages.SalonWorkTime.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.CARD_PROCESSING}
        name={SCREENS.CARD_PROCESSING}
        component={SetupCardProcessing}
        options={{
          title: translate(
            messages.CardProcessing.scope,
            messages.CardProcessing.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.BILLING_DETAILS}
        name={SCREENS.BILLING_DETAILS}
        component={SetupBillingDetails}
        options={{
          title: translate(
            messages.SetupBillingDetails.scope,
            messages.SetupBillingDetails.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.STAFF_SERVICES}
        name={SCREENS.STAFF_SERVICES}
        component={StaffServices}
        options={{
          title: translate(
            messages.StaffServices.scope,
            messages.StaffServices.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.ADD_SERVICES}
        name={SCREENS.ADD_SERVICES}
        component={ServiceAdd}
        options={({ route }) => ({
          title:
            route.params?.fromOpen === 'edit'
              ? translate(
                  messages.EditService.scope,
                  messages.EditService.options,
                )
              : translate(
                  messages.AddService.scope,
                  messages.AddService.options,
                ),
        })}
      />
      <Stack.Screen
        key={SCREENS.EDIT_SERVICES}
        name={SCREENS.EDIT_SERVICES}
        component={EditServicesScreen}
        options={{
          title: translate(
            messages.EditService.scope,
            messages.EditService.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.RESOURCES_CATEGORY_LIST}
        name={SCREENS.RESOURCES_CATEGORY_LIST}
        component={ResourceCatList}
        options={{
          title: translate(
            messages.ResourceCategoryList.scope,
            messages.ResourceCategoryList.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.RESOURCES_LIST}
        name={SCREENS.RESOURCES_LIST}
        component={ResourcesList}
        options={{
          title: translate(
            messages.ResourcesList.scope,
            messages.ResourcesList.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.ADD_EDIT_RESOURCE}
        name={SCREENS.ADD_EDIT_RESOURCE}
        component={AddEditResource}
        options={{
          title: translate(
            messages.AddEditResource.scope,
            messages.AddEditResource.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.ADD_EDIT_RESOURCE_CATEGORY}
        name={SCREENS.ADD_EDIT_RESOURCE_CATEGORY}
        component={AddEditResourceCategory}
        options={{
          title: translate(
            messages.AddEditResourceCategory.scope,
            messages.AddEditResourceCategory.options,
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.MEETING_CHAT}
        key={SCREENS.MEETING_CHAT}
        component={MeetingChat}
      />
      <Stack.Screen
        key={SCREENS.CLIENT_DETAILS}
        name={SCREENS.CLIENT_DETAILS}
        component={ClientDetailsScreen}
        options={{
          title: translate(
            messages.clientDetails.scope,
            messages.clientDetails.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.LEAD_DETAILS}
        name={SCREENS.LEAD_DETAILS}
        component={LeadDetailsScreen}
        options={{
          title: translate(
            messages.leadDetails.scope,
            messages.leadDetails.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.ADD_NEW_LEAD}
        name={SCREENS.ADD_NEW_LEAD}
        component={AddLeadScreen}
        options={{
          title: translate(messages.addLead.scope, messages.addLead.options),
        }}
      />
      <Stack.Screen
        key={SCREENS.SELECT_INTERESTS}
        name={SCREENS.SELECT_INTERESTS}
        component={SelectInterestsScreen}
        options={{
          title: translate(
            messages.selectInterests.scope,
            messages.selectInterests.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.LEAD_EDIT_CONTACT_CARD}
        name={SCREENS.LEAD_EDIT_CONTACT_CARD}
        component={EditLeadContactCard}
        options={({ route }) => ({
          title:
            route.params?.addLead === 'addLead'
              ? translate(
                  messages.addNewLead.scope,
                  messages.addNewLead.options,
                )
              : translate(messages.editLead.scope, messages.editLead.options), // В противном случае название будет "Edit Lead Card"
        })}
      />
      <Stack.Screen
        options={{
          headerShown: false,
        }}
        key={SCREENS.JOIN_SCREEN}
        name={SCREENS.JOIN_SCREEN}
        component={JoinScreen}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.exportData.scope,
            messages.exportData.options,
          ),
        }}
        key={SCREENS.SELECT_DATE}
        name={SCREENS.SELECT_DATE}
        component={SelectDate}
      />
      <Stack.Screen
        options={{
          title: translate(
            messages.exportData.scope,
            messages.exportData.options,
          ),
        }}
        key={SCREENS.SELECT_CLIENT}
        name={SCREENS.SELECT_CLIENT}
        component={PublicBookingAppointmentEditSelectClient}
      />
      <Stack.Screen
        key={SCREENS.MEETING}
        name={SCREENS.MEETING}
        options={{
          title: translate(
            messages.allLocations.scope,
            messages.allLocations.options,
          ),
        }}
        component={MeetingScreen}
      />
      <Stack.Screen
        key={SCREENS.SELECT_ITEM}
        name={SCREENS.SELECT_ITEM}
        options={{
          title: translate(
            messages.selectItem.scope,
            messages.selectItem.options,
          ),
        }}
        component={SelectItem}
      />
      <Stack.Screen
        key={SCREENS.MODAL_OK}
        name={SCREENS.MODAL_OK}
        options={{
          headerShown: false,
          presentation: 'transparentModal',
          animationEnabled: true,
          gestureEnabled: false,
        }}
        component={ModalOk}
      />
      <Stack.Screen
        key={SCREENS.ADD_APPOINTMENT}
        name={SCREENS.ADD_APPOINTMENT}
        component={AddAppointmentScreen}
        options={{
          title: translate(
            messages.addAppointment.scope,
            messages.addAppointment.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.UPDATE_APPOINTMENT}
        name={SCREENS.UPDATE_APPOINTMENT}
        component={UpdateAppointmentScreen}
        options={{
          title: translate(
            messages.updateAppointment.scope,
            messages.updateAppointment.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.CANCEL_APPOINTMENT}
        name={SCREENS.CANCEL_APPOINTMENT}
        component={CancelAppointmentScreen}
        options={{
          title: translate(
            messages.cancelAppointment.scope,
            messages.cancelAppointment.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.CHECKOUT}
        name={SCREENS.CHECKOUT}
        component={CheckoutScreen}
        options={{
          title: translate(messages.checkout.scope, messages.checkout.options),
        }}
      />
      <Stack.Screen
        key={SCREENS.NEW_CLIENT}
        name={SCREENS.NEW_CLIENT}
        component={AddClientScreen}
        options={{
          title: translate(
            messages.newClient.scope,
            messages.newClient.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.INFO}
        name={SCREENS.INFO}
        component={InfoScreen}
        options={{
          title: translate(messages.info.scope, messages.info.options),
        }}
      />
      <Stack.Screen
        key={SCREENS.STAFF_SETUP_APP_SYNC}
        name={SCREENS.STAFF_SETUP_APP_SYNC}
        component={StaffSetupAppSync}
        options={{
          title: translate(
            messages.StaffSetupAppSync.scope,
            messages.StaffSetupAppSync.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.ADDRESS_DETAILS}
        name={SCREENS.ADDRESS_DETAILS}
        component={AddressDetailsScreen}
        options={{
          title: translate(
            messages.addressDetails.scope,
            messages.addressDetails.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.CHOOSE_LIST}
        name={SCREENS.CHOOSE_LIST}
        component={ChooseBuyingList}
        options={{
          title: translate(
            messages.chooseWhatToBuy.scope,
            messages.chooseWhatToBuy.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.PAYMENT}
        name={SCREENS.PAYMENT}
        component={PaymentScreen}
        options={{
          title: translate(messages.payment.scope, messages.payment.options),
        }}
      />
      <Stack.Screen
        key={SCREENS.STAFF_CONSENT_FORM_WEBVIEW}
        name={SCREENS.STAFF_CONSENT_FORM_WEBVIEW}
        component={ConsentForm}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        key={SCREENS.STAFF_REJUVENATION_WEBVIEW}
        name={SCREENS.STAFF_REJUVENATION_WEBVIEW}
        component={Rejuvenation}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        key={SCREENS.ADD_TASK}
        name={SCREENS.ADD_TASK}
        component={AddTaskScreen}
        options={(props) => ({
          title: `${
            props.route.params?.actionType === 'add'
              ? translate(messages.create.scope, messages.create.options)
              : translate(messages.update.scope, messages.update.options)
          } ${(() => {
            switch (currentTask?.taskType) {
              case 'Task':
                return translate(
                  messages.addTask.scope,
                  messages.addTask.options,
                );
              case 'Email':
                return translate(
                  messages.addEmailLog.scope,
                  messages.addEmailLog.options,
                );
              case 'Meeting':
                return translate(
                  messages.addMeetingLog.scope,
                  messages.addMeetingLog.options,
                );
              case 'Call':
                return translate(
                  messages.addCallLog.scope,
                  messages.addCallLog.options,
                );
              default:
                return translate(
                  messages.addTask.scope,
                  messages.addTask.options,
                );
            }
          })()}`,
        })}
      />
      <Stack.Screen
        key={SCREENS.BUSY_TIME}
        name={SCREENS.BUSY_TIME}
        component={AddBusyTimeScreen}
        options={{
          title: translate(messages.busyTime.scope, messages.busyTime.options),
        }}
      />
      <Stack.Screen
        key={SCREENS.WEBVIEW}
        name={SCREENS.WEBVIEW}
        component={WebViewScreen}
        options={{ headerShown: false }}
      />
      {/* <Stack.Screen
        key={SCREENS.GOOGLE_WEB}
        name={SCREENS.GOOGLE_WEB}
        component={GoogleWebView}
        options={{
          title: translate(messages.googleWeb.scope, messages.googleWeb.options),
        }}
      /> */}
      <Stack.Screen
        key={SCREENS.WALLET_LIST_EDIT}
        name={SCREENS.WALLET_LIST_EDIT}
        component={EditClientAccountBalance}
        options={{
          title: translate(
            messages.WalletListEdit.scope,
            messages.WalletListEdit.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.WALLET_LIST}
        name={SCREENS.WALLET_LIST}
        component={SetupWalletList}
        options={{
          title: translate(
            messages.WalletList.scope,
            messages.WalletList.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.WALLET}
        name={SCREENS.WALLET}
        component={Wallet}
        options={{
          title: translate(messages.Wallet.scope, messages.Wallet.options),
        }}
      />
      <Stack.Screen
        key={SCREENS.PAYMENT_METHOD}
        name={SCREENS.PAYMENT_METHOD}
        component={PaymentMethod}
        options={{
          title: translate(
            messages.PaymentMethod.scope,
            messages.PaymentMethod.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.ADD_SALE}
        name={SCREENS.ADD_SALE}
        component={AddNewSale}
        options={{
          title: translate(
            messages.AddNewSale.scope,
            messages.AddNewSale.options,
          ),
        }}
      />
      <Stack.Screen
        key={SCREENS.CONTACTS_LIST}
        name={SCREENS.CONTACTS_LIST}
        component={ContactsListScreen}
        options={{
          title: translate(
            messages.ContactsList.scope,
            messages.ContactsList.options,
          ),
        }}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Add category',
        }}
        key={SCREENS.ADD_CATEGORY}
        name={SCREENS.ADD_CATEGORY}
        component={AddCategory}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Choose Service',
        }}
        key={SCREENS.SERVICES_LIST}
        name={SCREENS.SERVICES_LIST}
        component={ServiceList}
      />
      <Stack.Screen
        name={SCREENS.TOP_UP_CREDITS}
        component={TopUpCredits}
        key={SCREENS.TOP_UP_CREDITS}
        options={{
          title: translate(
            messages.topCredit.scope,
            messages.topCredit.options,
          ),

          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },
          headerTitleStyle: {
            color: 'white',
          },
          headerTintColor: theme.colors.background,
          headerLeft: () => <BackIcon color={theme.colors.background} />,
        }}
      />
      <Stack.Screen
        key={SCREENS.BLAST}
        name={SCREENS.BLAST}
        component={BlastScreen}
        options={{
          title: translate(messages.blast.scope, messages.blast.options),
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },
          headerTitleStyle: {
            color: 'white',
          },
          headerTintColor: theme.colors.background,
          headerLeft: () => <BackIcon color={'#ffffff'} />,
        }}
      />
      <Stack.Screen
        key={SCREENS.REJUVENATION_EDIT}
        name={SCREENS.REJUVENATION_EDIT}
        component={DrawingScreen}
        options={{
          title: translate(
            messages.rejuvenationEdit.scope,
            messages.rejuvenationEdit.options,
          ),
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.background,
          headerLeft: () => <BackIcon color={theme.colors.primary} />,
        }}
      />
      <Stack.Screen
        key={SCREENS.COMPARE}
        name={SCREENS.COMPARE}
        component={CompareScreen}
        options={{
          title: translate(messages.compare.scope, messages.compare.options),
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.background,
          headerLeft: () => <BackIcon color={theme.colors.primary} />,
        }}
      />
      <Stack.Screen
        key={SCREENS.COURSES_LIST}
        name={SCREENS.COURSES_LIST}
        component={CoursesScreen}
        options={{
          title: translate(messages.courses.scope, messages.courses.options),
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.background,
          headerLeft: () => <BackIcon color={theme.colors.primary} />,
        }}
      />
      <Stack.Screen
        key={SCREENS.MODULE_COURSE}
        name={SCREENS.MODULE_COURSE}
        component={CourseModule}
        options={{
          title: translate(messages.module.scope, messages.module.options),
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.background,
          headerLeft: () => <BackIcon color={theme.colors.primary} />,
        }}
      />
      <Stack.Screen
        key={SCREENS.COURSE_CATEGORY}
        name={SCREENS.COURSE_CATEGORY}
        component={CoursesCategory}
        options={{
          title: translate(
            messages.courseCategory.scope,
            messages.courseCategory.options,
          ),
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.background,
          headerLeft: () => <BackIcon color={theme.colors.primary} />,
        }}
      />
    </Stack.Navigator>
  );
};
export const DrawerNavigator = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  interface IconDrawerProps {
    color: string;
  }

  const IconDrawer = ({ color }: IconDrawerProps) => {
    return (
      <TouchableOpacity
        style={{ padding: theme.space.s }}
        onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
        <Ionicons name={'menu'} color={color} size={25} />
      </TouchableOpacity>
    );
  };
  return (
    <Drawer.Navigator
      screenOptions={{
        sceneContainerStyle: {
          backgroundColor: theme.colors.background,
        },
        drawerInactiveTintColor: theme.colors.textColor,
        drawerStyle: {
          width: theme.dimensions.width * 0.8,
          backgroundColor: theme.colors.background,
        },

        headerStyle: {
          backgroundColor: theme.colors.background,
          ...theme.defaultShadow,
        },
        drawerContentStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTitleStyle: { color: theme.colors.textColor },
        drawerType: 'front',
        headerLeft: () => <IconDrawer color={theme.colors.primary} />,
      }}
      drawerContent={DrawerContent}>
      <Drawer.Screen
        name={SCREENS.TODAY}
        component={TodayScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="AntDesign"
              name="home"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(messages.today.scope, messages.today.options),
        }}
      />

      <Drawer.Screen
        key={'Tools'}
        name={'Tools'}
        component={() => <></>}
        options={{
          onPressDisabled: true,
          title: translate(messages.Tools.scope, messages.Tools.options),
        }}
      />

      {/* <Drawer.Screen
        name={SCREENS.SALON}
        component={SalonScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="FontAwesome5"
              name="clinic-medical"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(
            messages.clinicDetails.scope,
            messages.clinicDetails.options,
          ),
        }}
      /> */}
      <Drawer.Screen
        name={SCREENS.TOP_UP}
        component={TopUpScreen}
        key={SCREENS.TOP_UP}
        options={{
          title: translate(
            messages.topCredit.scope,
            messages.topCredit.options,
          ),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="AntDesign"
              name="creditcard"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          headerTitleAlign: 'center',
          headerTintColor: theme.colors.textColor,
          headerLeft: () => <IconDrawer color={theme.colors.primary} />,
        }}
      />

      <Drawer.Screen
        name={SCREENS.BOOKINGS}
        component={BookingsScreen}
        options={{
          title: translate(messages.bookings.scope, messages.bookings.options),
          headerShown: false,
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Ionicons"
              name="calendar-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.REVIEWS}
        component={ReviewsScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="AntDesign"
              name="staro"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(messages.reviews.scope, messages.reviews.options),
        }}
      />
      <Drawer.Screen
        key={SCREENS.CHARGE}
        name={SCREENS.CHARGE}
        component={AddNewSale}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Ionicons"
              name="receipt-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),

          title: translate(messages.Charge.scope, messages.Charge.options),
        }}
      />
      <Drawer.Screen
        name={SCREENS.TASKS}
        component={TaskListScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Feather"
              name="check-circle"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(
            messages.tasksAndNotes.scope,
            messages.tasksAndNotes.options,
          ),
          headerRight: ({ tintColor, pressColor, pressOpacity }) => (
            <TasksFilterComponent />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.NEWS_FEED}
        component={NewsFeedScreen}
        options={{
          title: translate(messages.newsfeed.scope, messages.newsfeed.options),
          // headerRight: ({ tintColor, pressColor, pressOpacity }) => (
          //   <NewsFeedFilterComponent />
          // ),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Ionicons"
              name="mail-unread-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
      />
      <Drawer.Screen
        options={{
          title: translate(messages.contacts.scope, messages.contacts.options),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="FontAwesome"
              name="user-o"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
        name={SCREENS.CONTACTS}
        component={ContactsScreen}
      />
      <Drawer.Screen
        key={SCREENS.CONSENT_FORMS}
        name={SCREENS.CONSENT_FORMS}
        component={StaffConsentFormContactsList}
        options={{
          title: translate(
            messages.consentForm.scope,
            messages.consentForm.options,
          ),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="AntDesign"
              name="form"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.REJUVENATION}
        component={RejuvenationList}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="MaterialCommunityIcons"
              name="draw"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(
            messages.rejuvenation.scope,
            messages.rejuvenation.options,
          ),
          headerRight: ({ tintColor, pressColor, pressOpacity }) => (
            <TasksFilterComponent />
          ),
        }}
      />

      <Drawer.Screen
        key={SCREENS.MEETINGS}
        name={SCREENS.MEETINGS}
        component={MeetingComponent}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Fontisto"
              name="persons"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(messages.meetings.scope, messages.meetings.options),
        }}
      />
      <Drawer.Screen
        key={SCREENS.LEADS}
        name={SCREENS.LEADS}
        component={LeadsScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="MaterialIcons"
              name="leaderboard"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(messages.lead.scope, messages.lead.options),
        }}
      />
      <Drawer.Screen
        options={{
          headerShown: true,
          title: 'Notifications',
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="MaterialIcons"
              name="notifications-none"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
        key={SCREENS.NOTIFICATIONS}
        name={SCREENS.NOTIFICATIONS}
        component={NotificationsScreen}
      />
      <Drawer.Screen
        options={{
          title: translate(messages.refer.scope, messages.refer.options),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="MaterialCommunityIcons"
              name="share-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          headerTitleAlign: 'center',
          headerTitleStyle: {
            color: 'white',
          },
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },

          headerTintColor: theme.colors.textColor,
          headerLeft: () => <IconDrawer color="white" />,
        }}
        key={SCREENS.REFFERAL}
        name={SCREENS.REFFERAL}
        component={RefferalScreen}
      />
      <Drawer.Screen
        options={{
          title: translate(messages.reports.scope, messages.reports.options),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Ionicons"
              name="document-text-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
        key={SCREENS.REPORTS}
        name={SCREENS.REPORTS}
        component={Reports}
      />
      <Drawer.Screen
        name={SCREENS.SERVIVES}
        component={ServicesScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Ionicons"
              name="briefcase-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),

          title: translate(messages.services.scope, messages.services.options),
        }}
      />
      <Drawer.Screen
        name={SCREENS.INVENTORY}
        component={InventoryScreen}
        options={{
          title: translate(
            messages.inventory.scope,
            messages.inventory.options,
          ),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="MaterialCommunityIcons"
              name="cube-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.STAFF}
        component={StaffListScreen}
        options={{
          title: translate(messages.staff.scope, messages.staff.options),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Octicons"
              name="people"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },
          headerTitleStyle: {
            color: 'white',
          },
          headerTintColor: theme.colors.textColor,
          headerLeft: () => <IconDrawer color="white" />,
        }}
      />
      <Drawer.Screen
        options={{
          headerShown: true,
          title: translate(
            messages.verification.scope,
            messages.verification.options,
          ),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="FontAwesome5"
              name="passport"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
        key={SCREENS.VERIFY}
        name={SCREENS.VERIFY}
        component={PassportVerificationScreen}
      />

      <Drawer.Screen
        key={'Preferences'}
        name={'Preferences'}
        component={() => <></>}
        options={{
          onPressDisabled: true,
          title: translate(
            messages.Preferences.scope,
            messages.Preferences.options,
          ),
        }}
      />
      {/* <Drawer.Screen
        name={SCREENS.SETUP}
        component={Setup}
        options={{
          title: translate(messages.setup.scope, messages.setup.options),
          headerShown: false,
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="FontAwesome"
              name="gears"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
      /> */}
      <Drawer.Screen
        name={SCREENS.SETTINGS}
        component={SettingsScreen}
        options={{
          title: translate(messages.settings.scope, messages.settings.options),
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Fontisto"
              name="player-settings"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
        }}
      />
      <Drawer.Screen
        key={'Help & Support'}
        name={'Help & Support'}
        component={() => <></>}
        options={{
          onPressDisabled: true,
          title: translate(
            messages.HelpSupport.scope,
            messages.HelpSupport.options,
          ),
        }}
      />
      <Drawer.Screen
        key={SCREENS.CONTACT_SUPPORT}
        name={SCREENS.CONTACT_SUPPORT}
        component={ContactSupportScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Ionicons"
              name="help-buoy-outline"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(
            messages.ContactSupport.scope,
            messages.ContactSupport.options,
          ),
        }}
      />
      <Drawer.Screen
        key={SCREENS.HELPER_CENTER}
        name={SCREENS.HELPER_CENTER}
        component={HelperCenterScreen}
        options={{
          drawerIcon: ({ focused, size }) => (
            <IconComponent
              iconSet="Feather"
              name="book-open"
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textColor}
            />
          ),
          title: translate(
            messages.HelperCenter.scope,
            messages.HelperCenter.options,
          ),
        }}
      />
    </Drawer.Navigator>
  );
};
