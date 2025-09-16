import React from 'react';
import { Container, Content, Form, Text } from 'native-base';
import NavigationService from '@clinic/services/Navigation';
import Styles from '@clinic/screen/Staff/OnlineBooking/Styles';
import MobileAPI from '@clinic/services/MobileAPI';
import { Header, FooterButton } from '@clinic/components';
import { FormikFormPicker, Loader } from 'components';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { SafeAreaView, TextInput } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppStyle from 'Theme/AppStyle';

const Categories = [
  {
    value: 1,
    label: translate(messages.smsCredit.scope, messages.smsCredit.options),
  },
];

const Processor = [{ value: 1, label: 'GoCardless' }];

export default class extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      credit: '',
      myBundles: [],
      salon_id: '',
      loading: true,
    };
  }

  // Remember to add the second api call after u do the payment, and with Navigation
  componentDidMount = async () => {
    try {
      this.setState({ salon_id: await AsyncStorage.getItem('@salon_id') });
      const bundles = await MobileAPI.getInstance().runAction(
        'get_list_payment_procesors',
      );

      let bundleList = [];
      for (let i = 0; i < bundles.length; i++) {
        bundleList.push({ value: bundles[i].id, label: bundles[i].name });
      }

      const credit = await MobileAPI.getInstance().runAction(
        'get_sms_credit_balance',
      );
      this.setState({
        myBundles: bundleList,
        loading: false,
        credit: credit.data,
      });
    } catch (err) {
      console.error(err);
    }
  };

  handleSubmit = async (values) => {
    try {
      const { link } = await MobileAPI.getInstance().runAction(
        'initialize_payment',
        {
          category: 'sms',
          bundle: values.bundle,
          salon_id: this.state.salon_id,
        },
      );

      NavigationService.navigate('SetupTopupWebView', { link: link });
    } catch (err) {
      console.error(err);
    }
  };

  render() {
    const { credit, myBundles, loading } = this.state;

    return (
      <Container>
        <Header
          title={translate(
            messages.topCredit.scope,
            messages.topCredit.options,
          )}
        />
        <Loader isLoading={loading}>
          <Text style={[Styles.editContainerTitle, { margin: 20 }]}>
            {translate(
              messages.purcheSmsBundle.scope,
              messages.purcheSmsBundle.options,
            )}
          </Text>
          <Formik
            onSubmit={this.handleSubmit}
            enableReinitialize
            initialValues={{
              balance: credit.toString(),
              categories: Categories[0].value,
              bundle: myBundles[0]?.value,
              processor: Processor[0].value,
            }}
            validationSchema={Yup.object({
              balance: Yup.number().required(),
            })}>
            {({ handleSubmit: formikSubmit, values }) => (
              <>
                <Content>
                  <Form>
                    <Text style={AppStyle.title}>
                      {translate(
                        messages.balance.scope,
                        messages.balance.options,
                      )}
                    </Text>
                    <TextInput
                      style={AppStyle.nonEditableInput}
                      value={values.balance}
                      editable={false}
                    />
                    <FormikFormPicker
                      name="categories"
                      label={translate(
                        messages.cat.scope,
                        messages.cat.options,
                      )}
                      floatingLabel
                      items={Categories}
                    />
                    <FormikFormPicker
                      name="bundle"
                      label={translate(
                        messages.bundle.scope,
                        messages.bundle.options,
                      )}
                      floatingLabel
                      items={myBundles}
                    />
                    <FormikFormPicker
                      name="processor"
                      label={translate(
                        messages.payment.scope,
                        messages.payment.options,
                      )}
                      floatingLabel
                      items={Processor}
                    />
                  </Form>
                </Content>
                <SafeAreaView>
                  <FooterButton
                    primaryTitle={translate(
                      messages.purchese.scope,
                      messages.purchese.options,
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
