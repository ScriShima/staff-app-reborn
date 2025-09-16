import React from 'react';
import { Container, Content, Form, Toast } from 'native-base';
import { Header, FooterButton } from '@clinic/components';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import { translate } from 'i18n';
import messages from '../messages';
import * as Yup from 'yup';
import { NavigationService, MobileAPI } from '@clinic/services';
import { Dimensions, Text, TextInput } from 'react-native';
const windowHeight = Dimensions.get('window').height;
import AppStyle from 'Theme/AppStyle';
import RadioContainer from 'Components/Radio';

const ITEMS = [
  {
    value: 1,
    label: translate(messages.percent.scope, messages.percent.options),
  },
  {
    value: 2,
    label: translate(messages.value.scope, messages.value.options),
  },
];
export default class extends React.Component {
  handleAdd = async (values) => {
    try {
      const res = await MobileAPI.getInstance().runAction(
        'add_staff_discount',
        values,
      );

      if (res.type !== 'ok') {
        Toast.show({
          text: translate(messages.failedAdd.scope, messages.failedAdd.options),
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
        return;
      }

      Toast.show({
        text: translate(messages.succAdd.scope, messages.succAdd.options),
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      Navigation.back();
    } catch (err) {
      console.error('add discount type', err);
    }
  };

  render() {
    return (
      <Container>
        <Header
          title={translate(
            messages.addDiscount.scope,
            messages.addDiscount.options,
          )}
        />
        <Formik
          onSubmit={this.handleAdd}
          enableReinitialize
          initialValues={{
            name: '',
            value: '',
            type: ITEMS[0].value,
          }}
          validationSchema={Yup.object({
            name: Yup.string().required(),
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
                  <Text style={AppStyle.title}>Name</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('name')}
                    onBlur={handleBlur('name')}
                    value={values.name}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>Value</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('value')}
                    onBlur={handleBlur('value')}
                    value={values.value}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />

                  <Text style={AppStyle.title}>
                    {translate(messages.type.scope, messages.type.options)}
                  </Text>
                  <RadioContainer
                    values={ITEMS}
                    onPress={(idx, value) => {
                      //todo what = value;
                    }}
                  />
                </Form>
              </Content>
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
            </>
          )}
        </Formik>
      </Container>
    );
  }
}
