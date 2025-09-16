import React from 'react';
import { View, Text, Alert, SectionList } from 'react-native';
import { useSelector } from 'react-redux';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { selectCurrentBooking } from 'containers/CurrentBooking/slice/selectors';
import ContactListPickerContainer from 'containers/ContactsList/ContactPicker';
import useTheme from 'hooks/useTheme';
import ServicesListComponent from 'containers/ServicesList/components/ServicesList';
import ProductPickerComponent from './components/ProductPicker';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import CheckoutActionsComponent from './components/CheckoutActions';
import CheckoutInvoiceComponent from './components/CheckoutInvoice';
import ClientCardComponent from '../BookingDetailsScreen/components/ClientCard';
import CoursesListComponent from 'containers/ServicesList/components/CoursesListComponent';

const CheckoutScreen: React.FC<ICheckoutScreenProps> = (props) => {
  const theme = useTheme();
  const booking = useSelector(selectCurrentBooking);
  const { courses, services, total, client } = booking;
  const sections = [
    {
      data: [
        <View key="1" style={{ padding: theme.space.s }}>
          <FormattedMessage
            options={
              services?.length > 0
                ? messages.services.options
                : messages.courses.options
            }
            scope={
              services?.length > 0
                ? messages.services.scope
                : messages.courses.scope
            }
            style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
          />
          {booking.appointmentType === 'service' ? (
            <ServicesListComponent servicesList={services} />
          ) : (
            <CoursesListComponent coursesList={courses} />
          )}
        </View>,
        <View key="2" style={{ padding: theme.space.s }}>
          <ProductPickerComponent />
        </View>,
        <View key="3" style={{ padding: theme.space.s }}>
          <CheckoutInvoiceComponent />
        </View>,
      ],
    },
  ];

  return (
    <View
      style={{
        backgroundColor: theme.colors.background,
        flex: 1,
      }}>
      <View
        style={{
          padding: theme.space.s,
          borderBottomWidth: 1,
          borderBottomColor: 'grey',
        }}>
        {/* <ContactListPickerContainer
          onClientSelected={(client: any) => {
            Alert.alert(JSON.stringify(client));
          }}
          selectedClient={client}
        /> */}
        <ClientCardComponent
          clientAvatar={client?.avatar || ''}
          clientName={client?.name || ''}
          clientSurname={client?.surname || ''}
          clientEmail={client?.phone || ''}
          onPress={() => {}}
        />
      </View>
      <SectionList
        style={{ height: 100, marginBottom: 110 }}
        sections={sections}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => item}
        renderSectionHeader={({ section: { title } }) => <Text>{title}</Text>}
      />
      <View>
        <CheckoutActionsComponent />
      </View>
    </View>
  );
};
export interface ICheckoutScreenProps {}
export default CheckoutScreen;
