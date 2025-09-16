import React from 'react';
import { Container, Content, Form, View, Toast } from 'native-base'
import Styles from 'Screen/Staff/OnlineBooking/Styles'
import { Header, FooterButton } from 'Components'
import { FormikFormTextInput, FormikFormPicker } from 'Components'
import { Formik } from 'formik'
import Navigation from 'Services/Navigation'
import * as Yup from 'yup'
import { SafeAreaView } from 'react-native'
import { translate } from 'i18n'
import messages from '../messages'
import { NavigationService, MobileAPI } from 'Services'
import { Dimensions } from 'react-native'
const windowHeight = Dimensions.get('window').height

const ITEMS = [
  {value: 1, label: translate(messages.percent.scope, messages.percent.options)},
  {value: 2, label: translate(messages.value.scope, messages.value.options)},
]

export default class extends React.Component {
  constructor(props) {
    super(props)
    const { params } = this.props.navigation.state
    this.state = {
      item: params.item,
    }
  }

  handleEdit = async (values) => {
    try {
      const res = await MobileAPI.getInstance().runAction('update_booking_cancellation_fees', values)
      if (res.type !== 'success') {
        Toast.show({
          text: translate(messages.failedEdit.scope, messages.failedEdit.options),
          style: { height: 50, marginBottom: windowHeight-73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
        return
      }
      Toast.show({
        text: translate(messages.succEdit.scope, messages.succEdit.options),
        style: { height: 50, marginBottom: windowHeight-73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      })
      Navigation.back()
    } catch (err) {
      console.error('edit cancellation fee', err)
    }
  }

  render() {
    const { item } = this.state;
    const typeValue = item.type === 'percent' ? 1 : 2;
    return (
      <Container>
        <Header title={translate(messages.editCancelFee.scope, messages.editCancelFee.options)} />
        <Formik
          onSubmit={this.handleEdit}
          enableReinitialize
          initialValues={{
            name: item.name,
            hours: item.hours,
            value: item.value,
            type: typeValue,
            id: item.id
          }}
          validationSchema={Yup.object({
            name: Yup.string().required(),
            hours: Yup.number().required(),
            value: Yup.number().required(),
          })}
        >
          {({ handleSubmit: formikSubmit }) => (
            <>
              <Content>
                <Form>
                  <FormikFormTextInput name='name' label='Name' floatingLabel />
                  <FormikFormTextInput
                    name='hours'
                    label={translate(messages.hours.scope, messages.hours.options)}
                    floatingLabel
                    inputProps={{ keyboardType: 'numeric' }}
                  />
                  <FormikFormTextInput
                    name='value'
                    label={translate(messages.value.scope, messages.value.options)}
                    floatingLabel
                    inputProps={{ keyboardType: 'numeric' }}
                  />
                  <View style={Styles.space} />
                  <FormikFormPicker
                    name='type'
                    label={translate(messages.type.scope, messages.type.options)}
                    floatingLabel
                    items={ITEMS}
                  />
                </Form>
              </Content>
              <SafeAreaView>
                <FooterButton
                  primaryTitle={translate(messages.save.scope, messages.save.options)}
                  primaryOnPress={formikSubmit}
                  isShowingSecondary
                  secondaryTitle={translate(messages.cancel.scope, messages.cancel.options)}
                  secondaryOnPress={NavigationService.back}
                />
              </SafeAreaView>
            </>
          )}
        </Formik>
      </Container>
    )
  }
}