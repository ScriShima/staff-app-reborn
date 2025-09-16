import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TouchableHighlight,
  PermissionsAndroid,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useForm, Controller } from 'react-hook-form';
import { List } from 'react-native-paper';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import ControlledTextInput from 'components/ControlledTextInput';
import Avatar from 'components/Avatar';
import { makeStyles } from 'containers/NewClient/styles';
import AdditionalInfo from '../AdditionalInfo';
import { addClientAction } from '../../slice/actions';
import { selectClientSuccess } from '../../slice/selectors';

import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from '../validationSchema';
import { RoundButton } from 'components/RoundButton';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import { Picker } from '@react-native-picker/picker';
import DatePickerComponent from 'screens/staff/Appointment/components/DatePicker';
import moment from 'moment';

const AddClientForm = () => {
  const theme = useTheme();
  const styles = makeStyles();
  const [avatar, setAvatar] = useState('');
  const navigate = useNavigation();
  const dispatch = useDispatch();
  const selectedState = useSelector(selectClientSuccess);

  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 18);
  const minDate = new Date();
  minDate.setFullYear(minDate.getFullYear() - 100);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [gender, setGender] = useState('unknown');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
  } = useForm({
    mode: 'onChange',
    resolver: yupResolver(schema),
  });
  const handleAvatarPress = () => {
    launchImageLibrary(
      { mediaType: 'photo', includeBase64: true },
      ({ didCancel, assets }) =>
        !didCancel && setAvatar(`data:image/png;base64,${assets[0]?.base64}`),
    );
  };
  const handleCameraPress = async () => {
    const cameraPermission = PermissionsAndroid.PERMISSIONS.CAMERA;
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        cameraPermission,
      ]);

      if (granted[cameraPermission] === PermissionsAndroid.RESULTS.GRANTED) {
        launchCamera(
          {
            mediaType: 'photo',
            includeBase64: true,
          },
          (response) => {
            if (!response.didCancel && !response.error) {
              setAvatar(`data:image/png;base64,${response.assets[0]?.base64}`);
            }
          },
        );
      } else {
        console.log('Permissions denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };
  const onSubmit = async (payload: any) => {
    const GetInfoData = (await AsyncStorage.getItem('@infoData')) || '{}';
    const GetAddressData = (await AsyncStorage.getItem('@AddressData')) || '{}';
    const Info = JSON.parse(GetInfoData);
    const Address = JSON.parse(GetAddressData);
    let fullAddress =
      Address.region !== ''
        ? Address.address?.toString() +
          ', ' +
          Address.city?.toString() +
          ', ' +
          Address.region?.toString()
        : Address.address?.toString() + ', ' + Address.city?.toString();

    const addressObj = {
      address: fullAddress,
      postcode: payload.postcode,
    };

    const image = {
      image_file: avatar,
    };

    const data = {
      name: payload.name,
      surname: payload.surname,
      phone: payload.phone,
      email: payload.email,
      sex: gender,
      address: `${payload.address},${payload.city},${payload.region_stage}`,
      dob: moment(selectedDate).format('YYYY-MM-DD'),
      image_file: avatar,
      notes: payload.notes,
      postcode: payload.zipCode,
      email_appointments_optin:
        payload.email_appointments_optin === 0 ? 'false' : 1,
      email_purchases_optin: payload.email_purchases_optin === 0 ? 'false' : 1,
      email_marketing_optin: payload.email_marketing_optin === 0 ? 'false' : 1,
      email_other_optin: payload.email_other_optin === 0 ? 'false' : 1,
      sms_appointments_optin:
        payload.sms_appointments_optin === 0 ? 'false' : 1,
      sms_purchases_optin: payload.sms_purchases_optin === 0 ? 'false' : 1,
      sms_marketing_optin: payload.sms_marketing_optin === 0 ? 'false' : 1,
      sms_other_optin: payload.sms_other_optin === 0 ? 'false' : 1,
    };
    dispatch(addClientAction(data));
    await AsyncStorage.setItem('@infoData', '');
    await AsyncStorage.setItem('@AddressData', '');

    navigate.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <View
          style={{
            width: 130,
            height: 130,
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            marginTop: 30,
          }}>
          <TouchableOpacity onPress={() => handleAvatarPress()}>
            <Avatar
              title="Avatar"
              uri={avatar}
              style={styles.avatar}
              size={'medium'}
            />
          </TouchableOpacity>

          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 50,
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 0,
              right: 0,
              zIndex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#000000',
              shadowOffset: {
                width: 0,
                height: 3,
              },
              shadowOpacity: 0.18,
              shadowRadius: 4.59,
              elevation: 5,
            }}>
            <TouchableOpacity onPress={() => handleCameraPress()}>
              <IconComponent
                iconSet="AntDesign"
                name={'camera'}
                size={30}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
          </View>
        </View>
        <ControlledTextInput
          name={'name'}
          label={'First Name'}
          showLabel
          errorMessage={errors.name?.message}
          staticHolder={'name'}
          control={control}
          keyboardType={'default'}
        />
        <ControlledTextInput
          name={'surname'}
          label={'Last Name'}
          showLabel
          errorMessage={errors.surname?.message}
          staticHolder={'surname'}
          control={control}
          keyboardType={'default'}
        />
        <ControlledTextInput
          name={'phone'}
          label={'Phone'}
          showLabel
          errorMessage={errors.phone?.message}
          staticHolder={'phone'}
          control={control}
          keyboardType={'phone-pad'}
        />
        <ControlledTextInput
          name={'email'}
          label={'email'}
          showLabel
          errorMessage={errors.email?.message}
          staticHolder={'email'}
          control={control}
          keyboardType={'email-address'}
        />
        <View style={styles.accordionHolder}>
          <List.Accordion
            title="Email Notifications Preferences"
            style={{
              borderWidth: 1,
              borderColor: theme.colors.secondary,
              backgroundColor: theme.colors.background,
            }}>
            <View style={{ alignItems: 'flex-start', paddingVertical: 12 }}>
              <Controller
                control={control}
                name={'email_appointments_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Appointment Notification
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
              <Controller
                control={control}
                name={'email_purchases_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    text={'Purchases Notification'}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Purchases Notification
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
              <Controller
                control={control}
                name={'email_marketing_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    text={'Marketing Offers and Promotions'}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Marketing Offers and Promotions
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
              <Controller
                control={control}
                name={'email_other_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    text={'Other Notifications'}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Other Notifications
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
            </View>
          </List.Accordion>
        </View>

        <View style={styles.accordionHolder}>
          <List.Accordion
            title="SMS Notifications Preferences"
            style={{
              borderWidth: 1,
              borderColor: theme.colors.secondary,
              backgroundColor: theme.colors.background,
            }}>
            <View style={{ alignItems: 'flex-start', paddingVertical: 12 }}>
              <Controller
                control={control}
                name={'sms_appointments_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    text={'Appointment Notification'}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Appointment Notification
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
              <Controller
                control={control}
                name={'sms_purchases_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    text={'Purchases Notification'}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Purchases Notification
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
              <Controller
                control={control}
                name={'sms_marketing_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    text={'Marketing Offers and Promotions'}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Marketing Offers and Promotions
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
              <Controller
                control={control}
                name={'sms_other_optin'}
                defaultValue={'0'}
                render={({ field: { onChange, onBlur, value } }) => (
                  <BouncyCheckbox
                    size={25}
                    text={'Other Notifications'}
                    textComponent={
                      <CustomText style={styles.checkBoxText}>
                        Other Notifications
                      </CustomText>
                    }
                    fillColor={theme.colors.primary}
                    onPress={(bool) => {
                      bool ? onChange('1') : onChange('0');
                    }}
                    style={{ padding: 8 }}
                  />
                )}
              />
            </View>
          </List.Accordion>
        </View>
        <ControlledTextInput
          name={'notes'}
          label={'Client Notes (opt)'}
          showLabel
          errorMessage={errors.notes?.message}
          staticHolder={'notes'}
          control={control}
          keyboardType={'default'}
          inputStyle={styles.notesInput}
          multiline
          defaultValue={' '}
        />
        <CustomText style={{ marginTop: 30, fontSize: 20, fontWeight: 'bold' }}>
          Additional information
        </CustomText>
        <CustomText style={styles.title}>Gender</CustomText>
        <View style={{ borderBottomWidth: 1, borderBottomColor: 'grey' }}>
          <Picker
            style={styles.picker}
            itemStyle={styles.pickerItem}
            selectedValue={gender}
            onValueChange={(value) => setGender(value)}>
            <Picker.Item label="Male" value="m" />
            <Picker.Item label="Female" value="f" />
            <Picker.Item label="Gender-Neutral" value="gn" />
            <Picker.Item label="Gender-Fluid" value="gf" />
            <Picker.Item label="Trans-Masculine to Feminine" value="tmtf" />
            <Picker.Item label="Trans-Feminine to Masculine" value="tftm" />
            <Picker.Item label="Unknown" value="unknown" />
          </Picker>
        </View>
        <CustomText
          style={{
            alignSelf: 'flex-start',
            paddingVertical: theme.space.m,
            fontSize: theme.fontSizes.medium,
            fontWeight: '500',
            color: theme.colors.primary,
            marginBottom: -35,
            marginTop: 20,
          }}>
          Date of birth
        </CustomText>
        <DatePickerComponent
          mode="date"
          title={''}
          selectedDate={selectedDate}
          minimumDate={minDate}
          maximumDate={maxDate}
          onDateSelected={(date) => {
            setSelectedDate(date);
          }}
        />
        <ControlledTextInput
          name={'address'}
          label={'Address'}
          errorMessage={errors.address?.message}
          showLabel
          staticHolder={'Address'}
          control={control}
          keyboardType={'default'}
        />
        <ControlledTextInput
          name={'city'}
          label={'City'}
          errorMessage={errors.city?.message}
          showLabel
          staticHolder={'City'}
          control={control}
          keyboardType={'default'}
        />
        <ControlledTextInput
          name={'region_stage'}
          label={'Region / Stage'}
          errorMessage={errors.region_stage?.message}
          showLabel
          staticHolder={'Region / Stage'}
          control={control}
          keyboardType={'default'}
        />
        <ControlledTextInput
          name={'zipCode'}
          label={'Zip / Post Code'}
          errorMessage={errors.zipCode?.message}
          showLabel
          staticHolder={'Zip / Post Code'}
          control={control}
          keyboardType={'default'}
        />
        <View style={{ height: 30, width: '100%' }}></View>
      </ScrollView>
      <RoundButton
        saveButton
        style={{
          backgroundColor: theme.colors.primary,
          paddingVertical: theme.space.xs,
          marginHorizontal: theme.space.s,
        }}
        title="Save"
        onPress={handleSubmit(onSubmit)}
      />
    </SafeAreaView>
  );
};

export default AddClientForm;
