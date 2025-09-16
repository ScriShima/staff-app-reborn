import React from 'react';
import { Container, Content, Form, Toast } from 'native-base';
import NavigationService from '@clinic/services/Navigation';
import { FooterButton, Header } from '@clinic/components';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import { MobileAPI } from 'Services';
import * as Yup from 'yup';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { translate } from 'i18n';
import messages from '../../messages';
import { Dimensions, TextInput } from 'react-native';
import AppStyle from 'Theme/AppStyle';
import CustomText from 'components/CustomText';

const windowHeight = Dimensions.get('window').height;
export default class extends React.Component {
  handleAdd = async (values) => {
    try {
      values.added_by = await AsyncStorage.getItem('@id');

      const res = await MobileAPI.getInstance().runAction(
        'add_staff_tax_rates',
        values,
      );

      if (res.status !== 'ok') {
        Toast.show({
          text: translate(messages.addFail.scope, messages.addFail.options),
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
        return;
      }

      Toast.show({
        text: translate(messages.addSucc.scope, messages.addSucc.options),
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      Navigation.back();
    } catch (err) {
      console.error('setup taxes add', err);
    }
  };

  render() {
    return (
      <Container>
        <Header
          title={translate(messages.AddTax.scope, messages.AddTax.options)}
        />

        <Formik
          onSubmit={this.handleAdd}
          enableReinitialize
          initialValues={{
            name: '',
            bill_name: '',
            value: '',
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
              </Content>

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
            </>
          )}
        </Formik>
      </Container>
    );
  }
}
