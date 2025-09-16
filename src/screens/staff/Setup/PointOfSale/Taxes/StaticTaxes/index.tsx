import React from 'react';
import { Container, Content, Form, View } from 'native-base';
import Style from 'Theme/Style';
import { TextInput } from 'react-native';
import NavigationService from 'Services/Navigation';
import { Header, FooterButton } from 'Components';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { withNavigation } from 'react-navigation';
import { SafeAreaView } from 'react-native';
import { translate } from 'i18n';
import messages from '../messages';
import AppStyle from 'Theme/AppStyle';
import CustomText from 'components/CustomText';

class TaxesEdit extends React.Component {
  render() {
    return (
      <Container>
        <Header
          title={translate(
            messages.GeneralTax.scope,
            messages.GeneralTax.options,
          )}
        />
        <Content contentContainerStyle={Style.layoutDefault}>
          <View style={[false]}>
            <Formik
              onSubmit={this.handleSubmit}
              enableReinitialize
              initialValues={{
                tax_rate1: '0',
                tax_rate2: '0',
                tax_rate3: '0',
                tax_rate4: '0',
                tax_rate5: '0',
                tax_rate6: '0',
                tax_rate7: '0',
              }}
              validationSchema={Yup.object({
                tax_rate1: Yup.number(),
                tax_rate2: Yup.number(),
                tax_rate3: Yup.number(),
                tax_rate4: Yup.number(),
                tax_rate5: Yup.number(),
                tax_rate6: Yup.number(),
                tax_rate7: Yup.number(),
              })}>
              {({ handleChange, handleBlur, handleSubmit, values }) => (
                <Form>
                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.powerPlates.scope,
                      messages.powerPlates.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tax_rate1')}
                    onBlur={handleBlur('tax_rate1')}
                    value={values.tax_rate1}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />
                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.tanning1.scope,
                      messages.tanning1.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tax_rate2')}
                    onBlur={handleBlur('tax_rate2')}
                    value={values.tax_rate2}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />
                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.tanning2.scope,
                      messages.tanning2.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tax_rate3')}
                    onBlur={handleBlur('tax_rate3')}
                    value={values.tax_rate3}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />
                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.redLight.scope,
                      messages.redLight.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tax_rate4')}
                    onBlur={handleBlur('tax_rate4')}
                    value={values.tax_rate4}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />
                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.discount.scope,
                      messages.discount.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tax_rate5')}
                    onBlur={handleBlur('tax_rate5')}
                    value={values.tax_rate5}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />
                  <CustomText style={AppStyle.title}>
                    {translate(messages.drinks.scope, messages.drinks.options)}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tax_rate6')}
                    onBlur={handleBlur('tax_rate6')}
                    value={values.tax_rate6}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />
                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.treatwell.scope,
                      messages.treatwell.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('tax_rate7')}
                    onBlur={handleBlur('tax_rate7')}
                    value={values.tax_rate7}
                    placeholder={'Type here'}
                    keyboardType="numeric"
                  />
                </Form>
              )}
            </Formik>
            <View style={{ height: 15 }} />
          </View>
        </Content>
        <SafeAreaView>
          <FooterButton
            primaryTitle={translate(messages.Save.scope, messages.Save.options)}
            primaryOnPress={NavigationService.back}
            isShowingSecondary
            secondaryTitle={translate(
              messages.Cancel.scope,
              messages.Cancel.options,
            )}
            secondaryOnPress={NavigationService.back}
          />
        </SafeAreaView>
      </Container>
    );
  }
}

export default withNavigation(TaxesEdit);
