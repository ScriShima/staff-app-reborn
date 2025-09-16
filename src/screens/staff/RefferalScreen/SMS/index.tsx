import React from 'react';
import { FooterButton } from 'components/FooterButton';
import { Formik } from 'formik';
import * as Yup from 'yup';
import {
  SafeAreaView,
  Dimensions,
  Platform,
  Share,
  TextInput,
  View,
  ScrollView,
} from 'react-native';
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
import { phoneRegExp } from 'screens/staff/ClientDetailsScreen/components/AboutTab/validationSchema';
import { useSelector } from 'react-redux';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { request } from 'utils';
import DefaulTextInput from 'components/DefaultTextInput';

const Sms: React.FC<ISmsProps> = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  const user = useSelector(selectUser);
  const handleSubmit = async (values: {
    sms: string;
    comply: boolean;
    message: string;
  }) => {
    if (!values.sms.match(phoneRegExp)) {
      Toast.show({
        text1: translate(
          messages.validPhone.scope,
          messages.validPhone.options,
        ),
        // buttonText: 'OK',
        type: 'error',
        visibilityTime: 3000,
      });
      return;
    }

    if (values.comply === false) {
      Toast.show({
        text1: translate(messages.terms.scope, messages.terms.options),
        // buttonText: 'OK',
        type: 'error',
        visibilityTime: 3000,
      });
      return;
    }

    const { data: response } = await request.runAction('send_sms', {
      user_id: user.id,
      message: values.message,
      phone_number: values.sms,
    });

    // Here cast values.comply from bool to int, same for Email!!!!
    if (!!response) {
      Toast.show({
        text1: translate(messages.smsSucces.scope, messages.smsSucces.options),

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

  return (
    <ScrollView>
      <Formik
        onSubmit={handleSubmit}
        enableReinitialize
        initialValues={{
          sms: '',
          message:
            translate(
              messages.initialValue.scope,
              messages.initialValue.options,
            ) +
            `\n\nEmail :  contact@clinicsoftware.com\nPhone:  +44 2033693369\nclinicsoftware.com\nclinicsoftware.com/signup`,
          comply: false,
          share: 'https://clinicsoftware.com/ref/5d92219ac5d886f38b4',
        }}
        validationSchema={Yup.object({
          sms: Yup.string(),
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
            <CustomText style={AppStyle.textNote}>
              {translate(
                messages.inviteFriend.scope,
                messages.inviteFriend.options,
              )}
            </CustomText>

            <CustomText style={AppStyle.title}>
              {translate(messages.reciptSMS.scope, messages.reciptSMS.options)}
            </CustomText>
            <DefaulTextInput
              onChangeText={handleChange('sms')}
              onBlur={handleBlur('sms')}
              value={values.sms}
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
              minHeight={Platform.OS === 'ios' && 20 ? 20 * 20 : null}
              placeholder={'Type here'}
            />

            <CheckBox
              containerStyle={[
                AppStyle.checkBoxContainer,
                { backgroundColor: theme.colors.background },
              ]}
              textStyle={[
                AppStyle.checkBoxText,
                { color: theme.colors.textColor },
              ]}
              title={translate(
                messages.agreeTerms.scope,
                messages.agreeTerms.options,
              )}
              checked={values.comply}
              onPress={() => setFieldValue('comply', !values.comply)}
            />

            <RoundButton
              title="send SMS"
              saveButton
              style={{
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
export interface ISmsProps {}

export default Sms;
