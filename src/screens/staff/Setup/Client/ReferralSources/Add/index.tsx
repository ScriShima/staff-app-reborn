import React from 'react';
import { Container, Content, Form, Toast } from 'native-base';
import NavigationService from 'Services/Navigation';
import { FooterButton, Header } from 'Components';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Yup from 'yup';
import { MobileAPI } from 'Services';
import { translate } from 'i18n';
import messages from '../messages';
import { Dimensions, Text, TextInput } from 'react-native';
import AppStyle from 'Theme/AppStyle';

const windowHeight = Dimensions.get('window').height;

export default class extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      submit: false,
    };
  }

  handleAdd = async (values) => {
    values.added_by = await AsyncStorage.getItem('@id');

    try {
      const res = await MobileAPI.getInstance().runAction(
        'add_staff_marketing_sources',
        values,
      );

      if (res.type !== 'ok') {
        Toast.show({
          text: translate(
            messages.notAddReferral.scope,
            messages.notAddReferral.options,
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
        this.setState({ submit: false });
        return;
      }

      Toast.show({
        text: translate(
          messages.addReferralSucces.scope,
          messages.addReferralSucces.options,
        ),
        style: { height: windowHeight * 0.1, marginBottom: windowHeight * 0.8 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      this.setState({ submit: false });
      Navigation.back();
    } catch (err) {
      console.error(err);
    }
  };

  render() {
    const { submit } = this.state;
    return (
      <Container>
        <Header
          title={translate(
            messages.addMarketingSource.scope,
            messages.addMarketingSource.options,
          )}
        />
        <Formik
          onSubmit={(values) => {
            if (!submit) {
              this.setState({ submit: true });
              this.handleAdd(values).then((_) => {});
            }
          }}
          enableReinitialize
          initialValues={{
            name: '',
            tracking_code: '',
            display_order: '',
          }}
          validationSchema={Yup.object({
            name: Yup.string().required(),
            display_order: Yup.number(),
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
                  <Text style={AppStyle.title}>
                    {translate(
                      messages.displayOrder.scope,
                      messages.displayOrder.options,
                    )}
                  </Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('display_order')}
                    onBlur={handleBlur('display_order')}
                    value={values.display_order}
                    placeholder={'Type here'}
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
