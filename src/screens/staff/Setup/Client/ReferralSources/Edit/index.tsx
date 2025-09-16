import React from 'react';
import { Container, Content, Form, Toast } from 'native-base';
import NavigationService from '@clinic/services/Navigation';
import { Header, FooterButton } from '@clinic/components';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Yup from 'yup';
import { MobileAPI } from 'Services';
import { SafeAreaView, Text, TextInput, Dimensions } from 'react-native';
import { CheckBox } from 'react-native-elements';
import { translate } from 'i18n';
import messages from '../messages';
const windowHeight = Dimensions.get('window').height;
import AppStyle from 'Theme/AppStyle';

export default class extends React.Component {
  handleEdit = async (values) => {
    const staff_id = await AsyncStorage.getItem('@id');
    values.is_active = Number(values.is_active);
    values.added_by = staff_id;

    try {
      const res = await MobileAPI.getInstance().runAction(
        'update_staff_marketing_sources',
        values,
      );

      if (res.status !== 'ok') {
        Toast.show({
          text: translate(
            messages.notEditReferralSource.scope,
            messages.notEditReferralSource.options,
          ),
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          type: 'danger',
          duration: 3000,
        });
        return;
      }

      Toast.show({
        text: translate(
          messages.referralSourceEditsucces.scope,
          messages.referralSourceEditsucces.options,
        ),
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      Navigation.back();
    } catch (err) {
      console.error(
        translate(
          messages.marketingSourceEdit.scope,
          messages.marketingSourceEdit.options,
        ),
        err,
      );
    }
  };

  render() {
    const source = this.props.navigation.getParam('source');

    return (
      <Container>
        <Header
          title={translate(
            messages.editMarketingSource.scope,
            messages.editMarketingSource.options,
          )}
        />

        <Formik
          onSubmit={this.handleEdit}
          enableReinitialize
          initialValues={{
            id: source.id,
            name: source.name,
            tracking_code: source.tracking_code,
            display_order: source.display_order,
            is_active: Boolean(Number(source.is_active)),
          }}
          validationSchema={Yup.object({
            name: Yup.string().required(),
            display_order: Yup.number(),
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

                  <Text style={AppStyle.title}>
                    {translate(
                      messages.trackingCode.scope,
                      messages.trackingCode.options,
                    )}
                  </Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tracking_code')}
                    onBlur={handleBlur('tracking_code')}
                    value={values.tracking_code}
                    placeholder={'Type here'}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.isActive.scope,
                      messages.isActive.options,
                    )}
                    checked={values.is_active}
                    onPress={() =>
                      setFieldValue('is_active', !values.is_active)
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
      </Container>
    );
  }
}
