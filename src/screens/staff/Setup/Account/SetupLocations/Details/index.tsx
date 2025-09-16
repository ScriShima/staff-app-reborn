import React from 'react';
import { Container, Form } from 'native-base';
import { NavigationService } from '@clinic/services';
import { ScrollView, SafeAreaView, View, TextInput, Text } from 'react-native';
import AppStyle from 'Theme/AppStyle';
import RadioContainer from 'Components/Radio';

import { Header, Separator, FooterButton } from '@clinic/components';

import FormikFormpicker from '@clinic/components/Form/FormPicker';
import FormikFormSwitch from '@clinic/components/Form/FormSwitch';
import { Formik } from 'formik';
import { translate } from 'i18n';
import messages from '../messages';
import useTheme from 'hooks/useTheme';

function SetupLocationDetail({ navigation }) {
  const location = navigation.getParam('location');
  const theme = useTheme();

  const locations = [
    {
      label: translate(messages.Clinic.scope, messages.Clinic.options),
      value: 'clinic',
    },
    {
      label: translate(messages.Salon.scope, messages.Salon.options),
      value: 'salon',
    },
    {
      label: translate(messages.Spa.scope, messages.Spa.options),
      value: 'spa',
    },
  ];
  const timeFrame = [
    {
      label: '00:00 AM',
      value: '00:00:00',
    },
    {
      label: '00:30 AM',
      value: '00:30:00',
    },
    {
      label: '01:00 AM',
      value: '01:00:00',
    },
    {
      label: '01:30 AM',
      value: '01:30:00',
    },
    {
      label: '02:00 AM',
      value: '02:00:00',
    },
    {
      label: '02:30 AM',
      value: '02:30:00',
    },
    {
      label: '03:00 AM',
      value: '03:00:00',
    },
    {
      label: '03:30 AM',
      value: '03:30:00',
    },
    {
      label: '04:00 AM',
      value: '04:00:00',
    },
    {
      label: '04:30 AM',
      value: '04:30:00',
    },
    {
      label: '05:00 AM',
      value: '05:00:00',
    },
    {
      label: '05:30 AM',
      value: '05:30:00',
    },
    {
      label: '06:00 AM',
      value: '06:00:00',
    },
    {
      label: '06:30 AM',
      value: '06:30:00',
    },
    {
      label: '07:00 AM',
      value: '07:00:00',
    },
    {
      label: '07:30 AM',
      value: '07:30:00',
    },
    {
      label: '08:00 AM',
      value: '08:00:00',
    },
    {
      label: '08:30 AM',
      value: '08:30:00',
    },
    {
      label: '09:00 AM',
      value: '09:00:00',
    },
    {
      label: '09:30 AM',
      value: '09:30:00',
    },
    {
      label: '10:00 AM',
      value: '10:00:00',
    },
    {
      label: '10:30 AM',
      value: '10:30:00',
    },
    {
      label: '11:00 AM',
      value: '11:00:00',
    },
    {
      label: '11:30 AM',
      value: '11:30:00',
    },
    {
      label: '12:00 PM',
      value: '12:00:00',
    },
    {
      label: '12:30 PM',
      value: '12:30:00',
    },
    {
      label: '01:00 PM',
      value: '13:00:00',
    },
    {
      label: '01:30 PM',
      value: '13:30:00',
    },
    {
      label: '02:00 PM',
      value: '14:00:00',
    },
    {
      label: '02:30 PM',
      value: '14:30:00',
    },
    {
      label: '03:00 PM',
      value: '15:00:00',
    },
    {
      label: '03:30 PM',
      value: '15:30:00',
    },
    {
      label: '04:00 PM',
      value: '16:00:00',
    },
    {
      label: '04:30 PM',
      value: '16:30:00',
    },
    {
      label: '05:00 PM',
      value: '17:00:00',
    },
    {
      label: '05:30 PM',
      value: '17:30:00',
    },
    {
      label: '06:00 PM',
      value: '18:00:00',
    },
    {
      label: '06:30 PM',
      value: '18:30:00',
    },
    {
      label: '07:00 PM',
      value: '19:00:00',
    },
    {
      label: '07:30 PM',
      value: '19:30:00',
    },
    {
      label: '08:00 PM',
      value: '20:00:00',
    },
    {
      label: '08:30 PM',
      value: '20:30:00',
    },
    {
      label: '09:00 PM',
      value: '21:00:00',
    },
    {
      label: '09:30 PM',
      value: '21:30:00',
    },
    {
      label: '10:00 PM',
      value: '22:00:00',
    },
    {
      label: '10:30 PM',
      value: '22:30:00',
    },
    {
      label: '11:00 PM',
      value: '23:00:00',
    },
    {
      label: '11:30 PM',
      value: '23:30:00',
    },
  ];

  const isDisabled = true;
  const isEditable = false;

  const handleSubmit = () => {
    NavigationService.navigate('SetupLocationsEdit', { location });
  };

  return (
    <Container>
      <Header
        showStatusBar
        showNavLeft
        showNavMiddle
        title="Location Details"
        navMiddleType="large"
      />

      {/* <Content contentContainerStyle={Style.layoutDefault}> */}

      <Formik
        onSubmit={handleSubmit}
        enableReinitialize
        initialValues={{
          id: location?.id,
          title: location?.title,
          bill_title: location?.bill_title,
          bill_address_l1: location?.bill_address_l1,
          bill_address_l2: location?.bill_address_l2,
          bill_phone: location?.bill_phone,
          bill_vat_no: location?.bill_vat_no,
          post_code: location?.post_code,
          location_type: location?.type ? location?.type : 'clinic',
          web: location?.web,
          color: location?.color,

          receipt_header: location?.receipt_header,
          receipt_footer: location?.receipt_footer,
          print_receipts: Boolean(Number(location?.print_receipts)),
          center_receipts: Boolean(Number(location?.center_receipts)),
          online_booking: Boolean(Number(location?.online_booking)),
          loyalty_points_enabled: Boolean(
            Number(location?.loyalty_points_enabled),
          ),

          wd1_is_open: Boolean(Number(location?.wd1_is_open)),
          wd1_time_from: location?.wd1_time_from,
          wd1_time_to: location?.wd1_time_to,
          wd2_is_open: Boolean(Number(location?.wd2_is_open)),
          wd2_time_from: location?.wd2_time_from,
          wd2_time_to: location?.wd2_time_to,
          wd3_is_open: Boolean(Number(location?.wd3_is_open)),
          wd3_time_from: location?.wd3_time_from,
          wd3_time_to: location?.wd3_time_to,
          wd4_is_open: Boolean(Number(location?.wd4_is_open)),
          wd4_time_from: location?.wd4_time_from,
          wd4_time_to: location?.wd4_time_to,
          wd5_is_open: Boolean(Number(location?.wd5_is_open)),
          wd5_time_from: location?.wd5_time_from,
          wd5_time_to: location?.wd5_time_to,
          wd6_is_open: Boolean(Number(location?.wd6_is_open)),
          wd6_time_from: location?.wd6_time_from,
          wd6_time_to: location?.wd6_time_to,
          wd7_is_open: Boolean(Number(location?.wd7_is_open)),
          wd7_time_from: location?.wd7_time_from,
          wd7_time_to: location?.wd7_time_to,
        }}>
        {({ handleChange, handleBlur, handleSubmit: formikSubmit, values }) => (
          <Container>
            <ScrollView>
              <Form style={{ display: 'flex', flex: 1 }}>
                <Text style={AppStyle.title}>
                  {translate(messages.Title.scope, messages.Title.options)}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('title')}
                  onBlur={handleBlur('title')}
                  value={values.title}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.BillTitle.scope,
                    messages.BillTitle.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('bill_title')}
                  onBlur={handleBlur('bill_title')}
                  value={values.bill_title}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.AddressLine1.scope,
                    messages.AddressLine1.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('bill_address_l1')}
                  onBlur={handleBlur('bill_address_l1')}
                  value={values.bill_address_l1}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.AddressLine2.scope,
                    messages.AddressLine2.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('bill_address_l2')}
                  onBlur={handleBlur('bill_address_l2')}
                  value={values.bill_address_l2}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(messages.Phone.scope, messages.Phone.options)}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('bill_phone')}
                  onBlur={handleBlur('bill_phone')}
                  value={values.bill_phone}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(messages.VATNo.scope, messages.VATNo.options)}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('bill_vat_no')}
                  onBlur={handleBlur('bill_vat_no')}
                  value={values.bill_vat_no}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.Postcode.scope,
                    messages.Postcode.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('post_code')}
                  onBlur={handleBlur('post_code')}
                  value={values.post_code}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.LocationType.scope,
                    messages.LocationType.options,
                  )}
                </Text>
                <RadioContainer
                  values={locations}
                  isDisabled={true}
                  onPress={(idx, value) => {
                    values.location_type = value;
                  }}
                />

                <View style={{ marginBottom: 10 }} />

                <Text style={AppStyle.title}>
                  {translate(messages.Website.scope, messages.Website.options)}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('web')}
                  onBlur={handleBlur('web')}
                  value={values.web}
                  placeholder={'Empty'}
                  placeholderTextColor={theme.colors.contrast}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(messages.Color.scope, messages.Color.options)}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableInput}
                  onChangeText={handleChange('color')}
                  onBlur={handleBlur('color')}
                  value={values.color}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Empty'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.ReceiptHeader.scope,
                    messages.ReceiptHeader.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableMultilineInput}
                  onChangeText={handleChange('receipt_header')}
                  onBlur={handleBlur('receipt_header')}
                  value={values.receipt_header}
                  multiline={true}
                  numberOfLines={Platform.OS === 'ios' ? null : 5}
                  minHeight={Platform.OS === 'ios' && 10 ? 20 * 10 : null}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                  editable={false}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.ReceiptFooter.scope,
                    messages.ReceiptFooter.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.nonEditableMultilineInput}
                  onChangeText={handleChange('receipt_footer')}
                  onBlur={handleBlur('receipt_footer')}
                  value={values.receipt_footer}
                  multiline={true}
                  numberOfLines={Platform.OS === 'ios' ? null : 5}
                  minHeight={Platform.OS === 'ios' && 10 ? 20 * 10 : null}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                  editable={false}
                />

                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.PrintReceipts.scope,
                    messages.PrintReceipts.options,
                  )}
                  name="print_receipts"
                  isDisabled={true}
                />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.CenterReceipts.scope,
                    messages.CenterReceipts.options,
                  )}
                  name="center_receipts"
                  isDisabled={true}
                />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.OnlineBooking.scope,
                    messages.OnlineBooking.options,
                  )}
                  name="online_booking"
                  isDisabled={true}
                />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.LoyaltyPoints.scope,
                    messages.LoyaltyPoints.options,
                  )}
                  name="loyalty_points_enabled"
                  isDisabled={true}
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Monday.scope,
                    messages.Monday.options,
                  )}
                  name="wd1_is_open"
                  isDisabled={true}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd1_time_from"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd1_time_to"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Tuesday.scope,
                    messages.Tuesday.options,
                  )}
                  name="wd2_is_open"
                  isDisabled={true}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd2_time_from"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd2_time_to"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Wednesday.scope,
                    messages.Wednesday.options,
                  )}
                  name="wd3_is_open"
                  isDisabled={true}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd3_time_from"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd3_time_to"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Thursday.scope,
                    messages.Thursday.options,
                  )}
                  name="wd4_is_open"
                  isDisabled={true}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd4_time_from"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd4_time_to"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Friday.scope,
                    messages.Friday.options,
                  )}
                  name="wd5_is_open"
                  isDisabled={true}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd5_time_from"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd5_time_to"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Saturday.scope,
                    messages.Saturday.options,
                  )}
                  name="wd6_is_open"
                  isDisabled={true}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd6_time_from"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd6_time_to"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Sunday.scope,
                    messages.Sunday.options,
                  )}
                  name="wd7_is_open"
                  isDisabled={true}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd7_time_from"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
                <FormikFormpicker
                  inputProps={{ editable: isEditable }}
                  floatingLabel
                  name="wd7_time_to"
                  label="Location Type"
                  icon={{
                    name: 'location-outline',
                    type: 'Ionicons',
                  }}
                  items={timeFrame}
                  showLabel={false}
                  pickerProps={{ enabled: isEditable }}
                />
              </Form>
            </ScrollView>

            <SafeAreaView>
              <FooterButton
                primaryTitle={translate(
                  messages.Edit.scope,
                  messages.Edit.options,
                )}
                primaryOnPress={formikSubmit}
              />
            </SafeAreaView>
          </Container>
        )}
      </Formik>
      {/* </Content> */}
    </Container>
  );
}

export default SetupLocationDetail;
