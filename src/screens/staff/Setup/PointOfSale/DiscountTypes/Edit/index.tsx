import React from 'react';
import { Container, Content, Form, Toast } from 'native-base';
import { FooterButton, Header } from '@clinic/components';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import * as Yup from 'yup';
import { SafeAreaView, TouchableOpacity, TextInput, Text } from 'react-native';
import { translate } from 'i18n';
import messages from '../messages';
import { NavigationService, MobileAPI } from '@clinic/services';
import { ConfirmDialog } from 'react-native-simple-dialogs';
import { Dimensions } from 'react-native';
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
  constructor(props) {
    super(props);
    const { params } = this.props.navigation.state;
    this.state = {
      item: params.item,
      deleteDialog: false,
    };
  }

  handleEdit = async (values) => {
    try {
      const res = await MobileAPI.getInstance().runAction(
        'update_staff_discount',
        values,
      );

      if (res.type !== 'ok') {
        Toast.show({
          text: translate(
            messages.failedEdit.scope,
            messages.failedEdit.options,
          ),
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
        return;
      }

      Toast.show({
        text: translate(messages.succEdit.scope, messages.succEdit.options),
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      Navigation.back();
    } catch (err) {
      console.error('edit discount type', err);
    }
  };

  handleDelete = async () => {
    try {
      const res = await MobileAPI.getInstance().runAction(
        'delete_staff_discount',
        {
          id: this.state.item.id,
        },
      );

      if (res.type !== 'ok') {
        Toast.show({
          text: translate(
            messages.failedDelete.scope,
            messages.failedDelete.options,
          ),
          style: { height: 50, marginBottom: windowHeight - 73 },
          buttonStyle: { alignSelf: 'center' },
          buttonText: 'OK',
          type: 'danger',
          duration: 3000,
        });
        return;
      }

      Toast.show({
        text: translate(messages.succDelete.scope, messages.succDelete.options),
        style: { height: 50, marginBottom: windowHeight - 73 },
        buttonStyle: { alignSelf: 'center' },
        buttonText: 'OK',
        type: 'success',
        duration: 3000,
      });

      Navigation.back();
    } catch (err) {
      console.error('delete discount type', err);
    }
  };

  render() {
    const { item } = this.state;
    const typeValue = item.type === 'percent' ? 1 : 2;

    return (
      <Container>
        <Header
          title={translate(
            messages.editDiscount.scope,
            messages.editDiscount.options,
          )}
          navRightContent={() => (
            <TouchableOpacity
              onPress={() => this.setState({ deleteDialog: true })}>
              <Text style={{ color: '#fff', width: 45, fontSize: 13 }}>
                {translate(messages.Delete.scope, messages.Delete.options)}
              </Text>
            </TouchableOpacity>
          )}
        />

        <Formik
          onSubmit={this.handleEdit}
          enableReinitialize
          initialValues={{
            name: item.name,
            value: item.value,
            type: typeValue,
            id: item.id,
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

        <ConfirmDialog
          title={translate(
            messages.deleteConfirm.scope,
            messages.deleteConfirm.options,
          )}
          message={translate(messages.confirm.scope, messages.confirm.options)}
          visible={this.state.deleteDialog}
          onTouchOutside={() => this.setState({ deleteDialog: false })}
          positiveButton={{
            title: translate(messages.yes.scope, messages.yes.options),
            onPress: () => {
              this.handleDelete().then((_) => {});
              this.setState({ deleteDialog: false });
            },
          }}
          negativeButton={{
            title: translate(messages.no.scope, messages.no.options),
            onPress: () => this.setState({ deleteDialog: false }),
          }}
        />
      </Container>
    );
  }
}
