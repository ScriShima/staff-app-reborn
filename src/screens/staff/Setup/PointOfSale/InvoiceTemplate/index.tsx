import React from 'react';
import { Container, Content, Form, Toast } from 'native-base';
import NavigationService from '@clinic/services/Navigation';
import MobileAPI from '@clinic/services/MobileAPI';
import { Header, FooterButton, Loader } from '@clinic/components';
import { Formik } from 'formik';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Navigation from 'Services/Navigation';
import * as Yup from 'yup';
import { SafeAreaView, Text, TextInput } from 'react-native';
import { CheckBox } from 'react-native-elements';
import { translate } from 'i18n';
import messages from '../messages';
import { Dimensions } from 'react-native';
const windowHeight = Dimensions.get('window').height;
import AppStyle from 'Theme/AppStyle';
import RadioContainer from 'Components/Radio';

const TYPES = [
  { value: 'clinic', label: 'Clinic' },
  { value: 'salon', label: 'Salon' },
  { value: 'spa', label: 'Spa' },
];

export default class extends React.Component {
  state = {
    clinic: '',
    isLoading: true,
  };

  getData = async () => {
    const salon_id = await AsyncStorage.getItem('@salon_id');

    try {
      const { data } = await MobileAPI.getInstance().runAction('get_locations');

      this.setState({ clinic: data[salon_id - 1], isLoading: false }); //-1 here bc get locations starts from 0 and first salon is 1
    } catch (err) {
      console.error(err);
    }
  };

  async componentDidMount() {
    await this.getData();
  }

  handleSubmit = async (values) => {
    values.print_receipts = Number(values.print_receipts);
    values.center_receipts = Number(values.center_receipts);

    try {
      const res = await MobileAPI.getInstance().runAction(
        'update_location',
        values,
      );

      if (res.type !== 'success') {
        Toast.show({
          text: translate(
            messages.notEditInvoice.scope,
            messages.notEditInvoice.options,
          ),
          style: {
            height: windowHeight * 0.1,
            marginBottom: windowHeight * 0.8,
          },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
        return;
      }

      Toast.show({
        text: translate(
          messages.editSuccesInvoice.scope,
          messages.editSuccesInvoice.options,
        ),
        style: { height: windowHeight * 0.1, marginBottom: windowHeight * 0.8 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      Navigation.back();
    } catch (err) {
      console.error('invoice template', err);
    }
  };

  render() {
    const { clinic } = this.state;
    return (
      <Container>
        <Header
          title={translate(
            messages.invoiceTpl.scope,
            messages.invoiceTpl.options,
          )}
        />

        <Loader isLoading={this.state.isLoading}>
          <Formik
            onSubmit={this.handleSubmit}
            enableReinitialize
            initialValues={{
              id: clinic.id,

              title: clinic.title ? clinic.title : '',
              bill_title: clinic.bill_title ? clinic.bill_title : '',
              bill_address_l1: clinic.bill_address_l1
                ? clinic.bill_address_l1
                : '',
              bill_address_l2: clinic.bill_address_l2
                ? clinic.bill_address_l2
                : '',
              bill_phone: clinic.bill_phone ? clinic.bill_phone : '',
              post_code: clinic.post_code ? clinic.post_code : '',
              type: clinic.type ? clinic.type : 'clinic',

              receipt_width: clinic.receipt_width,
              receipt_header: clinic.receipt_header,
              receipt_footer: clinic.receipt_footer,
              print_receipts: clinic.print_receipts === '1',
              center_receipts: clinic.center_receipts === '1',
            }}
            validationSchema={Yup.object({
              title: Yup.string().required(),
              bill_title: Yup.string().required(),
              bill_address_l1: Yup.string().required(),
            })}>
            {({
              handleChange,
              handleBlur,
              handleSubmit: formikSubmit,
              setFieldValue,
              values,
            }) => (
              <>
                <Content>
                  <Form>
                    <Text style={AppStyle.title}>
                      {translate(messages.title.scope, messages.title.options)}
                    </Text>
                    <TextInput
                      style={AppStyle.input}
                      onChangeText={handleChange('title')}
                      onBlur={handleBlur('title')}
                      value={values.title}
                      placeholder={'Type here'}
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.billTiltle.scope,
                        messages.billTiltle.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.input}
                      onChangeText={handleChange('bill_title')}
                      onBlur={handleBlur('bill_title')}
                      value={values.bill_title}
                      placeholder={'Type here'}
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.adressLine1.scope,
                        messages.adressLine1.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.input}
                      onChangeText={handleChange('bill_address_l1')}
                      onBlur={handleBlur('bill_address_l1')}
                      value={values.bill_address_l1}
                      placeholder={'Type here'}
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.adressLine2.scope,
                        messages.adressLine2.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.input}
                      onChangeText={handleChange('bill_address_l2')}
                      onBlur={handleBlur('bill_address_l2')}
                      value={values.bill_address_l2}
                      placeholder={'Type here'}
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.phoneNumber.scope,
                        messages.phoneNumber.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.input}
                      onChangeText={handleChange('bill_phone')}
                      onBlur={handleBlur('bill_phone')}
                      value={values.bill_phone}
                      placeholder={'Type here'}
                      keyboardType="numeric"
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.postalCode.scope,
                        messages.postalCode.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.input}
                      onChangeText={handleChange('post_code')}
                      onBlur={handleBlur('post_code')}
                      value={values.post_code}
                      placeholder={'Type here'}
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.locationType.scope,
                        messages.locationType.options,
                      )}
                    </Text>
                    <RadioContainer
                      values={TYPES}
                      onPress={(idx, value) => {
                        values.type = value;
                      }}
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.reciptWidth.scope,
                        messages.reciptWidth.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.input}
                      onChangeText={handleChange('receipt_width')}
                      onBlur={handleBlur('receipt_width')}
                      value={values.receipt_width}
                      placeholder={'Type here'}
                      keyboardType="phone-pad"
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.reciptHeader.scope,
                        messages.reciptHeader.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.multilineInput}
                      onChangeText={handleChange('receipt_header')}
                      onBlur={handleBlur('receipt_header')}
                      value={values.receipt_header}
                      multiline={true}
                      numberOfLines={Platform.OS === 'ios' ? null : 8}
                      minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                      placeholder={'Type here'}
                    />

                    <Text style={AppStyle.title}>
                      {translate(
                        messages.receiptFooter.scope,
                        messages.receiptFooter.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.multilineInput}
                      onChangeText={handleChange('receipt_footer')}
                      onBlur={handleBlur('receipt_footer')}
                      value={values.receipt_footer}
                      multiline={true}
                      numberOfLines={Platform.OS === 'ios' ? null : 8}
                      minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                      placeholder={'Type here'}
                    />

                    <CheckBox
                      containerStyle={AppStyle.checkBoxContainer}
                      textStyle={AppStyle.checkBoxText}
                      title={translate(
                        messages.printReceipt.scope,
                        messages.printReceipt.options,
                      )}
                      checked={values.print_receipts}
                      onPress={() =>
                        setFieldValue('print_receipts', !values.print_receipts)
                      }
                    />

                    <CheckBox
                      containerStyle={AppStyle.checkBoxContainer}
                      textStyle={AppStyle.checkBoxText}
                      title={translate(
                        messages.centerReceipt.scope,
                        messages.centerReceipt.options,
                      )}
                      checked={values.center_receipts}
                      onPress={() =>
                        setFieldValue(
                          'center_receipts',
                          !values.center_receipts,
                        )
                      }
                    />
                  </Form>
                </Content>

                <SafeAreaView>
                  <FooterButton
                    primaryTitle={translate(
                      messages.save.scope,
                      messages.save.options,
                    )}
                    primaryOnPress={formikSubmit}
                    isShowingSecondary
                    secondaryTitle={translate(
                      messages.cancel.scope,
                      messages.cancel.options,
                    )}
                    secondaryOnPress={NavigationService.back}
                  />
                </SafeAreaView>
              </>
            )}
          </Formik>
        </Loader>
      </Container>
    );
  }
}
