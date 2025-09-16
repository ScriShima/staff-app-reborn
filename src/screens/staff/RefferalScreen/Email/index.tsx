import React, { useEffect, useState } from 'react';
import { ScrollView, Share, TextInput } from 'react-native';
import { View } from 'react-native';
import { FooterButton } from 'components/FooterButton';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { SafeAreaView, Dimensions, Platform } from 'react-native';
import { CheckBox } from 'react-native-elements';
import { translate } from 'i18n';
import messages from './messages';
const windowHeight = Dimensions.get('window').height;
import AppStyle from 'theme/AppStyle';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { useNavigation } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';
import { useSelector } from 'react-redux';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { request } from 'utils';
import DefaulTextInput from 'components/DefaultTextInput';

const Email: React.FC<IEmailProps> = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  const user = useSelector(selectUser);
  const handleSubmit = async (values: {
    email: string;
    message: string;
    comply: boolean;
    subject: string;
  }) => {
    console.log(values.message, 'MESSAGE');
    if (values.email === '' || !values.email) {
      Toast.show({
        text1: translate(
          messages.enterEmailAdress.scope,
          messages.enterEmailAdress.options,
        ),
        // buttonText: 'OK',

        visibilityTime: 3000,
      });
      return;
    }
    if (values.comply === false) {
      Toast.show({
        text1: translate(
          messages.agreeTerms.scope,
          messages.agreeTerms.options,
        ),
        type: 'error',
        visibilityTime: 3000,
      });
      return;
    }
    console.log(user.id);
    console.log(values.subject);
    console.log(values.email);
    console.log(values.message);

    const { data: response } = await request.runAction('send_email', {
      user_id: user.id,
      client_id: user.id,
      subject: values.subject,
      to: values.email,
      message: values.message,
    });

    if (response.type === 'success') {
      Toast.show({
        text1: translate(
          messages.emailSucces.scope,
          messages.emailSucces.options,
        ),
        visibilityTime: 3000,
        type: 'success',
      });
      return navigation.goBack();
    }
    Toast.show({
      text1: response.message,
      visibilityTime: 3000,
      type: 'error',
    });
  };
  const [userName, setuserName] = useState('');

  useEffect(() => {
    let name = '';
    let surname = '';
    if (user) {
      if (
        user.reference_data.name !== undefined &&
        user.reference_data.name !== null
      ) {
        name = user.reference_data.name;
      }
      if (
        user.reference_data.surname !== undefined &&
        user.reference_data.surname !== null
      ) {
        surname = user.reference_data.surname;
      }

      if (name === '' && surname === '') {
        if (
          user.reference_data.full_name !== undefined &&
          user.reference_data.full_name !== null
        ) {
          setuserName(user.reference_data.full_name);
        } else {
          if (
            user.reference_data.nickname !== undefined &&
            user.reference_data.nickname !== null
          ) {
            setuserName(user.reference_data.nickname);
          } else {
            setuserName('');
          }
        }
      } else {
        setuserName(name + ' ' + surname);
      }
    } else {
      setuserName('');
    }
  }, [user]);

  return (
    <ScrollView>
      <Formik
        onSubmit={handleSubmit}
        enableReinitialize
        initialValues={{
          subject:
            'This is a lovely crm that helped me increase my revenue! Also discount £100 for you!',
          email: '',
          message:
            translate(
              messages.emailMessaInitial.scope,
              messages.emailMessaInitial.options,
            ) +
            translate(
              messages.emailMiddleFirstMessage.scope,
              messages.emailMiddleFirstMessage.options,
            ) +
            userName +
            translate(
              messages.emailMiddleSecondMessage.scope,
              messages.emailMiddleSecondMessage.options,
            ) +
            '\nI think it could help you too, check it out.' +
            `\n\nEmail :  contact@clinicsoftware.com\nPhone:  +44 2033693369\nclinicsoftware.com\nclinicsoftware.com/signup`,
          comply: false,
          share: 'https://clinicsoftware.com/ref/5d92219ac5d886f38b4',
        }}
        validationSchema={Yup.object({
          email: Yup.string().email(),
          message: Yup.string().required(),
          comply: Yup.boolean(),
        })}>
        {({
          handleChange,
          handleBlur,
          handleSubmit: formikSubmit,
          setFieldValue,
          values,
        }) => (
          <>
            <CustomText style={{ margin: 15 }}>
              {translate(
                messages.inviteFriend.scope,
                messages.inviteFriend.options,
              )}
            </CustomText>

            <CustomText style={AppStyle.title}>
              {translate(
                messages.recipientEmail.scope,
                messages.recipientEmail.options,
              )}
            </CustomText>
            <DefaulTextInput
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              value={values.email}
              placeholderTextColor={theme.colors.contrast}
              placeholder={'Type here'}
            />
            <CustomText style={AppStyle.title}>
              {translate(messages.subject.scope, messages.subject.options)}
            </CustomText>
            <DefaulTextInput
              onChangeText={handleChange('subject')}
              onBlur={handleBlur('subject')}
              value={values.subject}
              placeholderTextColor={theme.colors.contrast}
              placeholder={'Type here'}
            />

            <CustomText style={AppStyle.title}>
              {translate(messages.mess.scope, messages.mess.options)}
            </CustomText>
            <DefaulTextInput
              style={AppStyle.multilineInput}
              onChangeText={handleChange('message')}
              onBlur={handleBlur('message')}
              value={values.message}
              multiline={true}
              numberOfLines={Platform.OS === 'ios' ? undefined : 12}
              minHeight={Platform.OS === 'ios' && 20 ? 20 * 20 : undefined}
              placeholder={'Type here'}
            />

            <View style={{ height: 10 }} />

            <CheckBox
              containerStyle={[
                AppStyle.checkBoxContainer,
                { backgroundColor: theme.colors.background },
              ]}
              textStyle={[
                AppStyle.checkBoxText,
                { color: theme.colors.textColor },
              ]}
              title={translate(messages.terms.scope, messages.terms.options)}
              checked={values.comply}
              onPress={() => setFieldValue('comply', !values.comply)}
            />

            <View style={{ height: 10 }} />

            <RoundButton
              title="send Email"
              saveButton
              style={{
                backgroundColor: theme.colors.primary,
                paddingVertical: theme.space.s,
                marginTop: theme.space.s,
                marginHorizontal: theme.space.xs,
                marginBottom: theme.space.l,
              }}
              onPress={formikSubmit}
            />
          </>
        )}
      </Formik>
    </ScrollView>
  );
};
export interface IEmailProps {}

export default Email;
