import React, { useCallback } from 'react';
import { Container, Form, Toast } from 'native-base';
import { MobileAPI, NavigationService } from '@clinic/services';
import {
  TouchableOpacity,
  ScrollView,
  TextInput,
  Text,
  View,
  Dimensions,
} from 'react-native';
import AppStyle from 'Theme/AppStyle';
import RadioContainer from 'Components/Radio';
import { Header, Separator, FooterButton } from '@clinic/components';
const windowHeight = Dimensions.get('window').height;
import FormikFormpicker from '@clinic/components/Form/FormPicker';
import FormikFormSwitch from '@clinic/components/Form/FormSwitch';
import { Formik } from 'formik';
import layoutStyles from '@clinic/theme/styles';
import { translate } from 'i18n';
import messages from '../messages';
import useTheme from 'hooks/useTheme';

const EditLocation = (props) => {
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
  const isDisabled = false;
  const isEditable = true;
  const location = props.navigation.getParam('location');

  const handleSubmit = useCallback(async (values) => {
    try {
      const data = {
        id: values.id,
        title: values.title,
        bill_title: values?.bill_title,
        bill_address_l1: values?.bill_address_l1,
        bill_address_l2: values?.bill_address_l2,
        bill_phone: values?.bill_phone,
        bill_vat_no: values?.bill_vat_no,
        post_code: values?.post_code,
        location_type: values?.location_type,
        web: values?.web,
        color: values?.color,

        receipt_header: values?.receipt_header,
        receipt_footer: values?.receipt_footer,
        print_receipts: Number(values?.print_receipts),
        center_receipts: Number(values?.center_receipts),
        online_booking: Number(values?.online_booking),
        loyalty_points_enabled: Number(values?.loyalty_points_enabled),

        wd1_is_open: Number(values?.wd1_is_open),
        wd1_time_from: values?.wd1_time_from,
        wd1_time_to: values?.wd1_time_to,
        wd2_is_open: Number(values?.wd2_is_open),
        wd2_time_from: values?.wd2_time_from,
        wd2_time_to: values?.wd2_time_to,
        wd3_is_open: Number(values?.wd3_is_open),
        wd3_time_from: values?.wd3_time_from,
        wd3_time_to: values?.wd3_time_to,
        wd4_is_open: Number(values?.wd4_is_open),
        wd4_time_from: values?.wd4_time_from,
        wd4_time_to: values?.wd4_time_to,
        wd5_is_open: Number(values?.wd5_is_open),
        wd5_time_from: values?.wd5_time_from,
        wd5_time_to: values?.wd5_time_to,
        wd6_is_open: Number(values?.wd6_is_open),
        wd6_time_from: values?.wd6_time_from,
        wd6_time_to: values?.wd6_time_to,
        wd7_is_open: Number(values?.wd7_is_open),
        wd7_time_from: values?.wd7_time_from,
        wd7_time_to: values?.wd7_time_to,
      };

      const { type, ...rest } = await MobileAPI.getInstance().runAction(
        'update_location',
        data,
      );

      if (type === 'error') {
        const { message } = rest;

        Toast.show({
          text: message,
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
      } else {
        Toast.show({
          text: translate(messages.succEdit.scope, messages.succEdit.options),
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'success',
          duration: 3000,
        });
      }

      setTimeout(() => {
        // const onSubmit = props.navigation.getParam('onSubmit');
        // onSubmit();
        NavigationService.navigate('SetupLocationsList');
      }, 1000);
    } catch (e) {
      console.error(e);
    }
  }, []);

  async function handleDelete() {
    const { type, ...rest } = await MobileAPI.getInstance().runAction(
      'delete_location',
      { id: location.id },
    );

    if (type === 'error') {
      const { message } = rest;

      Toast.show({
        text: message,
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'danger',
        duration: 3000,
      });
    } else {
      Toast.show({
        text: translate(messages.succDelete.scope, messages.succDelete.options),
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });
    }
    setTimeout(() => {
      // const onSubmit = props.navigation.getParam('onSubmit');
      // onSubmit();
      NavigationService.navigate('SetupLocationsList');
    }, 1000);
  }

  return (
    <Container>
      <Header
        showStatusBar
        showNavLeft
        showNavMiddle
        title={translate(
          messages.EditLocation.scope,
          messages.EditLocation.options,
        )}
        navMiddleType="large"
        showNavRight
        navRightContent={
          <TouchableOpacity
            onPress={() => {
              handleDelete();
            }}>
            <Text style={layoutStyles.navTextSmall}>
              {translate(messages.Delete.scope, messages.Delete.options)}
            </Text>
          </TouchableOpacity>
        }
      />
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
          location_type: location?.location_type,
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
        {({
          handleChange,
          handleBlur,
          handleSubmit: formikSubmit,
          resetForm,
          values,
        }) => (
          <Container>
            <ScrollView>
              <Form
                style={{
                  display: 'flex',
                  flex: 1,
                }}>
                <Text style={AppStyle.title}>
                  {translate(messages.Title.scope, messages.Title.options)}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('title')}
                  onBlur={handleBlur('title')}
                  value={values.title}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.BillTitle.scope,
                    messages.BillTitle.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('bill_title')}
                  onBlur={handleBlur('bill_title')}
                  value={values.bill_title}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.AddressLine1.scope,
                    messages.AddressLine1.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('bill_address_l1')}
                  onBlur={handleBlur('bill_address_l1')}
                  value={values.bill_address_l1}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.AddressLine2.scope,
                    messages.AddressLine2.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('bill_address_l2')}
                  onBlur={handleBlur('bill_address_l2')}
                  value={values.bill_address_l2}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(messages.Phone.scope, messages.Phone.options)}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('bill_phone')}
                  onBlur={handleBlur('bill_phone')}
                  value={values.bill_phone}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(messages.VATNo.scope, messages.VATNo.options)}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('bill_vat_no')}
                  onBlur={handleBlur('bill_vat_no')}
                  value={values.bill_vat_no}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.Postcode.scope,
                    messages.Postcode.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('post_code')}
                  onBlur={handleBlur('post_code')}
                  value={values.post_code}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.LocationType.scope,
                    messages.LocationType.options,
                  )}
                </Text>
                <RadioContainer
                  values={locations}
                  onPress={(idx, value) => {
                    values.location_type = value;
                  }}
                />

                <View style={{ marginBottom: 10 }} />

                <Text style={AppStyle.title}>
                  {translate(messages.Website.scope, messages.Website.options)}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('web')}
                  onBlur={handleBlur('web')}
                  value={values.web}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(messages.Color.scope, messages.Color.options)}
                </Text>
                <TextInput
                  style={AppStyle.input}
                  onChangeText={handleChange('color')}
                  onBlur={handleBlur('color')}
                  value={values.color}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.ReceiptHeader.scope,
                    messages.ReceiptHeader.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.multilineInput}
                  onChangeText={handleChange('receipt_header')}
                  onBlur={handleBlur('receipt_header')}
                  value={values.receipt_header}
                  multiline={true}
                  numberOfLines={Platform.OS === 'ios' ? null : 5}
                  minHeight={Platform.OS === 'ios' && 10 ? 20 * 10 : null}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <Text style={AppStyle.title}>
                  {translate(
                    messages.ReceiptFooter.scope,
                    messages.ReceiptFooter.options,
                  )}
                </Text>
                <TextInput
                  style={AppStyle.multilineInput}
                  onChangeText={handleChange('receipt_footer')}
                  onBlur={handleBlur('receipt_footer')}
                  value={values.receipt_footer}
                  multiline={true}
                  numberOfLines={Platform.OS === 'ios' ? null : 5}
                  minHeight={Platform.OS === 'ios' && 10 ? 20 * 10 : null}
                  placeholderTextColor={theme.colors.contrast}
                  placeholder={'Type here'}
                />

                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.PrintReceipts.scope,
                    messages.PrintReceipts.options,
                  )}
                  name="print_receipts"
                />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.CenterReceipts.scope,
                    messages.CenterReceipts.options,
                  )}
                  name="center_receipts"
                />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.OnlineBooking.scope,
                    messages.OnlineBooking.options,
                  )}
                  name="online_booking"
                />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.LoyaltyPoints.scope,
                    messages.LoyaltyPoints.options,
                  )}
                  name="loyalty_points_enabled"
                />
                <Separator />
                <FormikFormSwitch
                  floatingLabel
                  label={translate(
                    messages.Monday.scope,
                    messages.Monday.options,
                  )}
                  name="wd1_is_open"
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

            <FooterButton
              primaryTitle={translate(
                messages.Save.scope,
                messages.Save.options,
              )}
              primaryOnPress={formikSubmit}
              isShowingSecondary
              secondaryTitle={translate(
                messages.Cancel.scope,
                messages.Cancel.options,
              )}
              secondaryOnPress={() => {
                resetForm();
                NavigationService.navigate('SetupLocationsList');
              }}
            />
          </Container>
        )}
      </Formik>
    </Container>
  );
};

export default EditLocation;
