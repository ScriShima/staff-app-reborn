import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  ScrollView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

import moment from 'moment';
import * as RNLocalize from 'react-native-localize';
import RNcountries from './JsonFiles/RNcountries.json';
import countries from './JsonFiles/countries.json';
import languages from './JsonFiles/languages.json';
import currencies from './JsonFiles/currencies.json';
import timezones from './JsonFiles/timezones.json';
import countryCodes from './JsonFiles/countryCodes.json';
import a from 'assets/loadingDb.json';
import messages from './messages';

import { createStructuredSelector } from 'reselect';
import { useDispatch, useSelector } from 'react-redux';
import {
  makeSelectPayload,
  makeSelectError,
  makeSelectLoading,
} from './redux/selectors';
import { cleanUpAction, fillFormAction, signUpAction } from './redux/actions';
import { FormattedMessage } from 'components/FormattedMessage';
import { useNavigation } from '@react-navigation/native';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { RoundButton } from 'components/RoundButton';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { translate } from 'i18n';
import { SCREENS } from 'navigators/constants';
import { useBusyTimeSlice } from './redux';
import { showAlertAction } from 'providers/AlertsProvider/actions';
import AnimatedLottieView from 'lottie-react-native';
import PhoneCodePicker from 'components/PhoneCodePIcker';
import CustomText from 'components/CustomText';

const stateSelector = createStructuredSelector({
  form: makeSelectPayload,
  loading: makeSelectLoading,
  error: makeSelectError,
});

const StaffRegister = () => {
  useBusyTimeSlice();
  const styles = makeStyles();
  const theme = useTheme();
  const { form, loading, error } = useSelector(stateSelector);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const user_type = 'staff';
  const [hide, setHide] = useState(true);
  const [phoneCodeModalVisible, setPhoneCodeModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(
    countryCodes.find((x) => x.code === 'GB')!.dial_code,
  );
  const [showAddress, setShowAddress] = useState(false);
  const timezone_RN = moment().utcOffset() / 60;
  const timezone_country = RNcountries[RNLocalize.getCountry()];

  const animationRef = useRef(null);

  useEffect(() => {
    animationRef?.current?.play(0, 30);
  }, [animationRef.current]);

  const handleSubmit = async () => {
    dispatch(signUpAction());
    // setTimeout(navigateToBusinessSetup, 3000);
  };

  useEffect(() => {
    initForm();
    return () => {
      cleanForm();
    };
  }, []);

  useEffect(() => {
    if (error) {
      dispatch(
        showAlertAction({
          title:
            error?.response?.data?.data.message ||
            'There has been a problem while processing the signup, Please try again!',
          duration: 5000,
          gravity: 'top',
          type: 'warning',
        }),
      );

      try {
        console.log(JSON.stringify(error.error));
      } catch (e) {
        console.log('parse err');
      }

      console.log(error?.response?.data?.data.message);
    }
  }, [error]);

  const initForm = () => {
    const prefix = countryCodes.find((x) => x.code === 'GB')!.dial_code;
    const country = countries.find((x) => x.Code === 'GB')!.Code;
    const timezone = timezones.find((x) => x[0] === 'Europe/London')?.[0];
    const currency = currencies.find((x) => x.cc === 'GBP')!.cc;
    const terms = '1';

    dispatch(
      fillFormAction({
        ...form,
        prefix,
        country,
        timezone,
        currency,
        terms,
        user_type,
      }),
    );
  };

  const cleanForm = () => dispatch(cleanUpAction({}));
  const setForm = (payload: {
    name?: string;
    surname?: string;
    company_name?: string;
    prefix?: any;
    phone?: string;
    email?: string;
    password?: string;
    country?: any;
    timezone?: any;
    currency?: any;
    terms?: boolean;
  }) => dispatch(fillFormAction({ ...form, ...payload }));

  return (
    <SafeAreaView>
      {loading ? (
        <View
          style={{
            paddingHorizontal: theme.space.m,
            justifyContent: 'center',
          }}>
          {/* <ActivityIndicator
              style={{ marginTop: theme.space.s }}
              size={'large'}></ActivityIndicator> */}
          <AnimatedLottieView
            loop={true}
            ref={animationRef}
            style={{
              width: '100%',
              height: 200,
            }}
            source={a}
          />
          <CustomText
            style={{
              fontSize: theme.fontSizes.large,
              marginTop: theme.space.l,
            }}>
            You will get an email confirmation that your account has been
            created. Please wait for check your email in a few minutes. We are
            importing your database.
          </CustomText>
          <CustomText style={{ opacity: 0.8, marginTop: theme.space.xs }}>
            Usually Sign up takes 5 minutes, we apologize fot any troubles that
            it can cause.
          </CustomText>
        </View>
      ) : (
        <ScrollView>
          <View style={styles.logo}>
            <FormattedMessage style={styles.logoText} {...messages.title} />
            <FormattedMessage
              style={styles.logoSubtext}
              {...messages.subtitle}
            />
          </View>
          {/* <TouchableOpacity
              style={{ marginLeft: 15, marginVertical: 20 }}
              onPress={() => navigation.goBack()}>
              <IconComponent size={20} name="arrowleft" iconSet="AntDesign" />
            </TouchableOpacity> */}
          <FormattedMessage style={styles.title} {...messages.heading} />
          {/* <FormattedMessage
              style={styles.inputLabel}
              {...messages.language}
            /> */}
          {/* <View  style={styles.input}>
              <Picker
                enabled={!loading}
                selectedValue={form?.language}
                onValueChange={(language) => {
                  Alert.alert(
                    'Change Language',
                    'Are you sure you want to change the language?',
                    [
                      {
                        text: 'Cancel',
                        style: 'cancel',
                      },
                      {
                        text: 'OK',
                        onPress: () => {
                          dispatch(changeLocaleAction(language));
                          setTimeout(() => {
                            navigation.dispatch(StackActions.popToTop());
                            navigation.push('Start');
                            navigation.push('StaffRegister');
                            setForm({ language });
                          }, 300);
                        },
                      },
                    ],
                  );
                }}
                style={{ height: 50 }}>
                {languages.map((item) => (
                  <Picker.Item
                    label={`${item.emoji}  ${item.name}`}
                    value={item.code}
                    key={`${item.code}`}
                  />
                ))}
              </Picker>
            </View> */}
          <FormattedMessage style={styles.inputLabel} {...messages.firstName} />
          <View style={styles.input}>
            <TextInput
              style={styles.textInput}
              editable={!loading}
              onChangeText={(name) => setForm({ name })}
            />
          </View>
          <FormattedMessage style={styles.inputLabel} {...messages.lastName} />
          <View style={styles.input}>
            <TextInput
              style={styles.textInput}
              editable={!loading}
              onChangeText={(surname) => setForm({ surname })}
            />
          </View>
          <FormattedMessage
            style={styles.inputLabel}
            {...messages.businessName}
          />
          <View style={styles.input}>
            <TextInput
              style={styles.textInput}
              editable={!loading}
              onChangeText={(company_name) => setForm({ company_name })}
            />
          </View>
          <FormattedMessage style={styles.inputLabel} {...messages.phone} />
          <View style={styles.phone}>
            <TouchableOpacity
              style={{
                width: 50,
                height: 50,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => setPhoneCodeModalVisible(true)}>
              <View
                style={{
                  width: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 50,
                  backgroundColor: 'rgba(128, 128, 128, 0.1)',
                  borderRadius: theme.space.s,
                }}>
                <CustomText>{selectedCountry}</CustomText>
              </View>
              <PhoneCodePicker
                visible={phoneCodeModalVisible}
                onDismiss={() => setPhoneCodeModalVisible(false)}
                onChooseCountry={(country) => {
                  console.log(country);
                  setSelectedCountry(country);
                }}
              />
            </TouchableOpacity>

            <View
              style={[
                styles.input,
                {
                  width: '80%',
                  borderRadius: 4,
                  backgroundColor: theme.colors.backgroundDarker,
                },
              ]}>
              <TextInput
                style={styles.textInput}
                editable={!loading}
                onChangeText={(value) =>
                  setForm({ phone: selectedCountry + value })
                }
                keyboardType="phone-pad"
              />
            </View>
          </View>
          <FormattedMessage style={styles.inputLabel} {...messages.email} />
          <View style={styles.input}>
            <TextInput
              style={styles.textInput}
              editable={!loading}
              onChangeText={(email) => setForm({ email })}
            />
          </View>
          <FormattedMessage style={styles.inputLabel} {...messages.password} />
          <View
            style={[
              styles.input,
              {
                alignItems: 'center',
              },
            ]}>
            <TextInput
              style={{
                flex: 1,
                paddingHorizontal: theme.space.s,
              }}
              editable={!loading}
              secureTextEntry={hide}
              onChangeText={(password) => setForm({ password })}
            />
            <TouchableOpacity
              style={{ marginRight: 5 }}
              onPress={() => setHide(!hide)}>
              <IconComponent
                iconSet="Feather"
                name={hide ? 'eye' : 'eye-off'}
                size={20}
              />
            </TouchableOpacity>
          </View>
          {!showAddress ? (
            <>
              <FormattedMessage
                style={styles.inputLabel}
                {...messages.location}
              />
              <View
                style={[
                  styles.input,
                  {
                    alignItems: 'center',
                    backgroundColor: theme.colors.backgroundDarker,
                  },
                ]}>
                <TextInput
                  style={[
                    {
                      flex: 1,
                      paddingHorizontal: theme.space.s,
                    },
                  ]}
                  editable={!loading}
                  placeholder={`${timezone_country} (GMT +${timezone_RN}:00)`}
                />

                <TouchableOpacity onPress={() => setShowAddress(true)}>
                  <FormattedMessage
                    style={{ marginRight: 10, color: theme.colors.primary }}
                    {...messages.edit}
                  />
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <View style={styles.hr} />
              <FormattedMessage
                style={{ marginTop: 20, marginLeft: 15 }}
                {...messages.location}
              />
              <FormattedMessage
                style={styles.inputLabel}
                {...messages.country}
              />
              <Picker
                enabled={!loading}
                selectedValue={form?.country}
                onValueChange={(country) => setForm({ country })}
                style={[styles.input, { height: 50 }]}>
                {countries.map(({ Name: iLabel, Code: iValue }) => (
                  <Picker.Item
                    label={iLabel}
                    value={iValue}
                    key={`${iLabel}${iValue}`}
                  />
                ))}
              </Picker>
              <FormattedMessage
                style={styles.inputLabel}
                {...messages.timezone}
              />
              <Picker
                enabled={!loading}
                selectedValue={form?.timezone}
                onValueChange={(timezone) => setForm({ timezone })}
                style={[styles.input, { height: 50 }]}>
                {timezones.map((item) => (
                  <Picker.Item
                    label={item[1]}
                    value={item[0]}
                    key={`${item[1]}${item[0]}`}
                  />
                ))}
              </Picker>
              <FormattedMessage
                style={styles.inputLabel}
                {...messages.currency}
              />
              <Picker
                enabled={!loading}
                selectedValue={form?.currency}
                onValueChange={(currency) => setForm({ currency })}
                style={[styles.input, { height: 50 }]}>
                {currencies.map(({ name: iLabel, cc: iValue }) => (
                  <Picker.Item
                    label={iLabel}
                    value={iValue}
                    key={`${iLabel}${iValue}`}
                  />
                ))}
              </Picker>

              <View style={styles.hr} />
            </>
          )}

          <View
            style={{
              marginBottom: 20,
              marginTop: 15,
              flexDirection: 'row',
              marginLeft: theme.space.s,
            }}>
            <BouncyCheckbox
              fillColor={theme.colors.primary}
              onPress={() => !loading && setForm({ terms: !form?.terms })}>
              {/* <IconComponent
                  size={20}
                  name={
                    form?.terms ? 'checkbox-marked' : 'checkbox-blank-outline'
                  }
                  iconSet={
                    form?.terms
                      ? 'MaterialCommunityIcons'
                      : 'MaterialCommunityIcons'
                  }
                  color={theme.colors.textColor}
                /> */}
            </BouncyCheckbox>

            <View>
              <CustomText>
                I agree to the
                <CustomText
                  style={{ color: theme.colors.primary }}
                  onPress={() =>
                    navigation.navigate(SCREENS.TERMS, {
                      link: 'https://clinicsoftware.com/privacy-policy-clinicsoftware-com-crm-ios-and-android-apps',
                    })
                  }>
                  {' '}
                  privacy policy{' '}
                </CustomText>
                and
                <CustomText
                  style={{ color: theme.colors.primary }}
                  onPress={() =>
                    navigation.navigate(SCREENS.TERMS, {
                      link: 'https://clinicsoftware.com/terms-conditions-clinicsoftware-com-crm-ios-and-android-apps',
                    })
                  }>
                  {' '}
                  terms of service{' '}
                </CustomText>
              </CustomText>
            </View>
          </View>
          <RoundButton
            title={
              loading
                ? translate(messages.loading.scope, messages.loading.options)
                : translate(messages.signup.scope, messages.signup.options)
            }
            saveButton
            style={[styles.submit]}
            onPress={handleSubmit}
            disabled={loading}></RoundButton>
          <View style={styles.footer1}>
            <FormattedMessage
              style={{ fontSize: 15 }}
              {...messages.alreadyHave}
            />
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}
              style={styles.touchableOp}>
              <FormattedMessage
                style={{ color: theme.colors.textColor, fontSize: 17 }}
                {...messages.signin}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.footer2}>
            <CustomText>@ 2021 CLINICSOFTWARE</CustomText>
            <TouchableOpacity
              onPress={() => navigation.navigate('RegisterContactSupport', {})}
              style={styles.touchableOp}></TouchableOpacity>
          </View>
          <View style={{ height: 10 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default StaffRegister;

const makeStyles = makeStyleSheet((theme) => ({
  logo: {
    height: 75,
    // backgroundColor: '#F6F6F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    color: theme.colors.textColor,
    alignItems: 'center',
    width: '100%',
    height: '100%',
    paddingHorizontal: theme.space.s,
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  logoSubtext: {
    fontSize: 15,
    letterSpacing: 0.5,
    paddingHorizontal: theme.space.xs,
    textAlign: 'center',
  },
  title: {
    marginLeft: 15,
    // marginTop: 15,
    fontSize: 25,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  inputLabel: {
    marginLeft: 15,
    marginTop: 20,
    marginBottom: 5,
    fontSize: 14,
  },
  input: {
    borderRadius: 4,
    marginLeft: 15,
    width: '91%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.backgroundDarker,
    paddingVertical: Platform.OS === 'android' ? 0 : theme.space.xs,
  },
  submit: {
    borderRadius: 4,
    marginLeft: 15,
    paddingVertical: theme.space.s,
    width: '91%',
    backgroundColor: theme.colors.primary,
  },
  footer1: {
    alignItems: 'center',
    marginTop: 25,
  },
  footer2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '85%',
    alignSelf: 'center',
    alignItems: 'center',
  },
  phone: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginLeft: 15,
  },
  hr: {
    marginTop: 20,
    borderBottomColor: 'grey',
    borderBottomWidth: 0.2,
  },

  touchableOp: {
    height: 50,
    justifyContent: 'center',
  },
}));
