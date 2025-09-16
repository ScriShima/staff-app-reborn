import React from 'react';
import { View, TextInput } from 'react-native';
import { Container, Content, Form, Toast } from 'native-base';
import NavigationService from '@clinic/services/Navigation';
import { Header, FooterButton } from '@clinic/components';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import { MobileAPI } from 'Services';
import * as Yup from 'yup';
import { SafeAreaView } from 'react-native';
import { translate } from 'i18n';
import messages from '../../messages';
import { Dimensions } from 'react-native';
const windowHeight = Dimensions.get('window').height;
import AppStyle from 'Theme/AppStyle';
import CustomText from 'components/CustomText';

export default class extends React.Component {
  handleEdit = async (values) => {
    try {
      const res = await MobileAPI.getInstance().runAction(
        'update_staff_tax_rates',
        values,
      );

      if (res.status !== 'ok') {
        Toast.show({
          text: translate(messages.editFail.scope, messages.editFail.options),
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
        return;
      }

      Toast.show({
        text: translate(messages.editSucc.scope, messages.editSucc.options),
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      Navigation.back();
    } catch (err) {
      console.error('setup taxes edit', err);
    }
  };

  render() {
    const tax = this.props.navigation.getParam('tax');

    return (
      <Container>
        <Header
          title={translate(messages.EditTax.scope, messages.EditTax.options)}
        />

        <Formik
          onSubmit={this.handleEdit}
          enableReinitialize
          initialValues={{
            id: tax.id,
            name: tax.name,
            bill_name: tax.bill_name,
            value: parseFloat(tax.value).toFixed(2),
          }}
          validationSchema={Yup.object({
            name: Yup.string().required(),
            bill_name: Yup.string().nullable(),
            value: Yup.number().required(),
          })}>
          {({
            handleChange,
            handleBlur,
            handleSubmit: formikSubmit,
            values,
          }) => (
            <>
              <Content>
                <Form>
                  <CustomText style={AppStyle.title}>
                    {translate(messages.Name.scope, messages.Name.options)}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('name')}
                    onBlur={handleBlur('name')}
                    value={values.name}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.BillName.scope,
                      messages.BillName.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bill_name')}
                    onBlur={handleBlur('bill_name')}
                    value={values.bill_name}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(messages.Value.scope, messages.Value.options)}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('value')}
                    onBlur={handleBlur('value')}
                    value={values.value}
                    placeholder={'Type here'}
                  />
                </Form>

                <View style={{ height: 20 }} />
              </Content>

              <SafeAreaView>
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
                  secondaryOnPress={NavigationService.back}
                />
              </SafeAreaView>
            </>
          )}
        </Formik>
      </Container>
    );
  }
}
