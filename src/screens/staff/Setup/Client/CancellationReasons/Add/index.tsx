import React from 'react'
import { Container, Content, Form, Toast } from 'native-base'
import { Header, FooterButton } from 'Components'
import { FormikFormTextInput, FormikFormPicker } from 'Components'
import { Formik } from 'formik'
import Navigation from 'Services/Navigation'
import { translate } from 'i18n'
import messages from '../messages'
import * as Yup from 'yup'
import { NavigationService, MobileAPI } from 'Services'
import { Dimensions } from 'react-native'
const windowHeight = Dimensions.get('window').height

const ITEMS = [
  {value: 1, label: translate(messages.percent.scope, messages.percent.options)},
  {value: 2, label: translate(messages.value.scope, messages.value.options)},
]

export default class extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      submit: false
    }
  }

  handleAdd = async (values) => {
    try {
      const res = await MobileAPI.getInstance().runAction('add_booking_cancellation_fees', values)
      if (res.type !== 'ok') {
        Toast.show({
          text: translate(messages.failedAdd.scope, messages.failedAdd.options),
          style: { height: windowHeight * 0.1, marginBottom: windowHeight * 0.8 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        })
        this.setState({ submit: false })
        return
      }
      Toast.show({
        text: translate(messages.succAdd.scope, messages.succAdd.options),
        style: { height: windowHeight * 0.1, marginBottom: windowHeight * 0.8 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      })
      this.setState({ submit: false })
      Navigation.back()
    } catch (err) {
      console.error('add cancellation fee', err)
    }
  }

  render() {
    const { submit } = this.state

    return (
      <Container>
        <Header title={translate(messages.addCancelFee.scope, messages.addCancelFee.options)} />
        <Formik
          onSubmit={(values) => {
            if (!submit) {
              this.setState({ submit: true })
              this.handleAdd(values).then(_ => {})
            }
          }}
          enableReinitialize
          initialValues={{
            name: '',
            hours: '',
            value: '',
            type: ITEMS[0].value,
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
                  <FormikFormTextInput
                    name='name'
                    label={translate(messages.name.scope, messages.name.options)}
                    floatingLabel
                  />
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
                    inputProps={{ keyboardType: 'numeric', }}
                  />
                  <FormikFormPicker
                    name='type'
                    label={translate(messages.type.scope, messages.type.options)}
                    floatingLabel
                    items={ITEMS}
                  />
                </Form>
              </Content>
              <FooterButton
                primaryTitle={translate(messages.save.scope, messages.save.options)}
                primaryOnPress={formikSubmit}
                isShowingSecondary
                secondaryTitle={translate(messages.cancel.scope, messages.cancel.options)}
                secondaryOnPress={NavigationService.back}
              />
            </>
          )}
        </Formik>
      </Container>
    )
  }
}