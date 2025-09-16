import { yupResolver } from '@hookform/resolvers/yup';
import {
  selectClient,
  selectLoading,
} from 'containers/CurrentClient/slice/selectors';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
  Image,
  ImageBackground,
  TouchableHighlight,
  PermissionsAndroid,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { schema } from './validationSchema';
import ControlledTextInput from 'components/ControlledTextInput';
import { ActionButton } from 'components/ActionButton';
import useTheme from 'hooks/useTheme';
import {
  deleteClientProfileAction,
  updateClientProfile,
} from 'containers/CurrentClient/slice/actions';
import { RoundButton } from 'components/RoundButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { translate } from 'i18n';
import messages from './messages';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { request } from 'utils';
import { TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { Avatar, List } from 'react-native-paper';
import IconComponent from 'components/IconComponent/IconComponent';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { BottomSheet } from 'components/BottomSheet';
import CustomText from 'components/CustomText';
import { resetRejuvenationProcedure } from 'containers/Rejuvenation/slice/reducer';
import { Picker } from '@react-native-picker/picker';
import ActionPopUp from '../PopUpAction';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import moment from 'moment';
import axios from 'axios';
import DatePickerComponent from 'screens/staff/Appointment/components/DatePicker';

const AboutTab: React.FC<IActivityTabProps> = (props) => {
  const theme = useTheme();
  const client = useSelector(selectClient);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const currency = useSelector(selectCurrency);

  const [editEnabled, setEditEnabled] = useState(false);
  const [sales, setSales] = useState(0);
  const [bookings, setBookings] = useState([]);
  const loading = useSelector(selectLoading);
  const [closeOnLoad, setCloseOnLoad] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 18);
  const minDate = new Date();
  minDate.setFullYear(minDate.getFullYear() - 100);
  const fullAddress = client?.address.split(',');
  // console.log(client, 'CLIENT');
  useEffect(() => {
    client?.dob !== undefined
      ? setSelectedDate(new Date(client?.dob))
      : setSelectedDate(new Date());

    if (fullAddress?.length === 3) {
      setAddress(fullAddress[0]);
      setCity(fullAddress[1]);
      setRegion(fullAddress[2]);
    }
    if (client?.avatar) {
      fetch(avatar)
        .then((response) => response.blob())
        .then((blob) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            setAvatar(reader.result);
          };
          reader.readAsDataURL(blob);
        })
        .catch((error) => {
          console.error('Error loading image:', error);
        });
    }
  }, []);

  const [emailApp, setEmailApp] = useState(
    Boolean(Number(client?.email_appointments_optin)),
  );
  const [emailPurc, setEmailPurc] = useState(
    Boolean(Number(client?.email_purchases_optin)),
  );
  const [emailMark, setEmailMark] = useState(
    Boolean(Number(client?.email_marketing_optin)),
  );
  const [emailOth, setEmailOth] = useState(
    Boolean(Number(client?.email_other_optin)),
  );
  const [smsApp, setSmsApp] = useState(
    Boolean(Number(client?.sms_appointments_optin)),
  );
  const [smsPurc, setSmsPurc] = useState(
    Boolean(Number(client?.sms_purchases_optin)),
  );
  const [smsMark, setSmsMark] = useState(
    Boolean(Number(client?.sms_marketing_optin)),
  );
  const [smsOth, setSmsOth] = useState(
    Boolean(Number(client?.sms_other_optin)),
  );
  const [popUpVisible, setPopUpVisible] = useState(false);
  const [gender, setGender] = useState(client?.sex || 'unknown');
  const [avatar, setAvatar] = useState(
    client?.avatar || client?.image_file || null,
  );
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  // console.log(client, 'CLIENT-----');
  const onOpen = () => {
    setPopUpVisible(true);
  };
  const onClose = () => {
    setPopUpVisible(false);
  };
  const deleteProfile = () => {
    dispatch(
      deleteClientProfileAction({
        client_id: client?.id,
      }),
    );
    setEditEnabled(!editEnabled);
    navigation.goBack();
  };

  const styles = makeStyle();
  const {
    handleSubmit,
    formState: { errors },
    control,
    setValue,
    getValues,
  } = useForm({
    mode: 'onChange',

    resolver: yupResolver(schema),
  });

  function toggleEdit() {
    setEditEnabled(!editEnabled);
  }

  useEffect(() => {
    if (!loading.updateClient && closeOnLoad) {
      navigation.goBack();

      setEditEnabled(!editEnabled);
    }
  }, [loading.updateClient]);

  function saveChanges(payload: any) {
    console.log(payload, 'PAYLOAD');
    console.log(gender, 'GENDER');

    console.log(emailApp === true ? 1 : 'false');
    // console.log(Number(emailPurc));
    // console.log(Number(emailMark));
    // console.log(Number(emailOth));
    // console.log(Number(smsApp));
    // console.log(Number(smsPurc));
    // console.log(Number(smsMark));
    // console.log(Number(smsOth));

    // console.log(moment(selectedDate).format('YYYY-MM-DD'), 'DOB');
    console.log(
      client.id,
      'CLIENT ID---------------------------------------------',
    );
    dispatch(
      updateClientProfile({
        payload: {
          id: client.id,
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
          email_appointments_optin: emailApp === true ? 1 : 'false',
          email_purchases_optin: emailPurc === true ? 1 : 'false',
          email_marketing_optin: emailMark === true ? 1 : 'false',
          email_other_optin: emailOth === true ? 1 : 'false',
          sms_appointments_optin: smsApp === true ? 1 : 'false',
          sms_purchases_optin: smsPurc === true ? 1 : 'false',
          sms_marketing_optin: smsMark === true ? 1 : 'false',
          sms_other_optin: smsOth === true ? 1 : 'false',
        },
        // gdpr: {
        //   client_id: client.id,
        //   email_appointments_optin: Number(emailApp),
        //   email_purchases_optin: Number(emailPurc),
        //   email_marketing_optin: Number(emailMark),
        //   email_other_optin: Number(emailOth),
        //   sms_appointments_optin: Number(smsApp),
        //   sms_purchases_optin: Number(smsPurc),
        //   sms_marketing_optin: Number(smsMark),
        //   sms_other_optin: Number(smsOth),
        // },
      }),
    );

    setCloseOnLoad(true);
  }

  useEffect(() => {
    if (client) {
      setEmailApp(Boolean(Number(client.email_appointments_optin)));
      setEmailPurc(Boolean(Number(client.email_purchases_optin)));
      setEmailMark(Boolean(Number(client.email_marketing_optin)));
      setEmailOth(Boolean(Number(client.email_other_optin)));

      setSmsApp(Boolean(Number(client.sms_appointments_optin)));
      setSmsPurc(Boolean(Number(client.sms_purchases_optin)));
      setSmsMark(Boolean(Number(client.sms_marketing_optin)));
      setSmsOth(Boolean(Number(client.sms_other_optin)));
    }
  }, [client]);

  const handleAvatarPress = () => {
    launchImageLibrary(
      { mediaType: 'photo', includeBase64: true },
      ({ didCancel, assets }) => {
        !didCancel && setAvatar(`data:image/png;base64,${assets[0]?.base64}`);
      },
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

  const initValues = async () => {
    await AsyncStorage.multiRemove([
      '@gender',
      '@birthday',
      '@marketingSource',
      '@address',
      '@city',
      '@region',
      '@zip',
    ]);

    try {
      let {
        data: { data: dataBookings },
      } = await request.runAction('get_appointments', {
        client_id: client.id,
      });

      setBookings(dataBookings);

      let {
        data: { data: dataActivity },
      } = await request.runAction('get_staff_client_activity', {
        id: client.id,
      });

      let sum = 0;
      for (let i = 0; i < dataActivity.length; i++) {
        const dataInActivity = dataActivity[i].data;
        if (dataInActivity.value) {
          sum = +dataInActivity.value;
        }
      }
      setSales(sum);
    } catch (err) {
      console.error(err);
    }
  };

  const renderGDPR = (type: string) => {
    return (
      <>
        {type === 'email' ? (
          <>
            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    onPress={(bool) => setEmailApp(bool)}
                    isChecked={emailApp}
                    size={25}></BouncyCheckbox>

                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Appointment Nofication
                    </CustomText>
                  </View>
                </>
              }></List.Item>

            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    onPress={(bool) => setEmailPurc(bool)}
                    isChecked={emailPurc}
                    size={25}
                  />
                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Purchases Nofication
                    </CustomText>
                  </View>
                </>
              }></List.Item>

            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    onPress={(bool) => setEmailMark(bool)}
                    isChecked={emailMark}
                    size={25}
                  />
                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Marketing Offers and Promotions
                    </CustomText>
                  </View>
                </>
              }></List.Item>

            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    onPress={(bool) => setEmailOth(bool)}
                    isChecked={emailOth}
                    size={25}
                  />
                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Other Notifications
                    </CustomText>
                  </View>
                </>
              }></List.Item>
          </>
        ) : (
          <>
            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    onPress={(bool) => {
                      setSmsApp(bool);
                    }}
                    isChecked={smsApp}
                    size={25}
                  />
                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Appointment Nofication
                    </CustomText>
                  </View>
                </>
              }></List.Item>

            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    onPress={(bool) => setSmsPurc(bool)}
                    isChecked={smsPurc}
                    size={25}
                  />
                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Purchases Nofication
                    </CustomText>
                  </View>
                </>
              }></List.Item>

            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    isChecked={smsMark}
                    onPress={(bool) => setSmsMark(bool)}
                    size={25}
                  />
                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Marketing Offers and Promotions
                    </CustomText>
                  </View>
                </>
              }></List.Item>

            <List.Item
              title={
                <>
                  <BouncyCheckbox
                    disabled={!editEnabled}
                    onPress={(bool) => setSmsOth(bool)}
                    isChecked={smsOth}
                    size={25}
                  />
                  <View>
                    <CustomText style={{ fontSize: 14 }}>
                      Other Notifications
                    </CustomText>
                  </View>
                </>
              }></List.Item>
          </>
        )}
      </>
    );
  };

  useEffect(() => {
    initValues();
    dispatch(resetRejuvenationProcedure());
  }, []);

  return (
    <ScrollView
      contentContainerStyle={{
        marginHorizontal: theme.space.s,
        paddingBottom: theme.insets.bottom + 150,
      }}>
      <ActionPopUp
        visible={popUpVisible}
        onClose={onClose}
        deleteProfile={deleteProfile}
      />
      <View style={styles.salesAndOutstandingAmounts}>
        <View style={styles.totalSales}>
          <CustomText style={styles.bigCenteredBoldText}>
            {currency?.prefix}
            {sales}
          </CustomText>
          <CustomText>
            {translate(messages.TotalSales.scope, messages.TotalSales.options)}
          </CustomText>
        </View>
        <TouchableOpacity
          disabled
          style={styles.balanceContainer}
          onPress={() =>
            navigation.navigate('ClientBalance', { id: client.id })
          }>
          {client?.balance < 0 ? (
            <View>
              <CustomText
                style={[styles.bigCenteredBoldText, styles.outstanding]}>
                {`-${currency?.prefix}${-client?.balance}`}
              </CustomText>
              <CustomText>
                {translate(
                  messages.Outstanding.scope,
                  messages.Outstanding.options,
                )}
              </CustomText>
            </View>
          ) : (
            <View>
              <CustomText
                style={[
                  styles.bigCenteredBoldText,
                  client?.balance > 0 && styles.balance,
                ]}>
                {`${currency?.prefix}${client?.balance}`}
              </CustomText>
              <CustomText>
                {translate(messages.Balance.scope, messages.Balance.options)}
              </CustomText>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.appointmentDetailsContainer}>
        <View style={styles.statusInfoContainer}>
          <CustomText style={{ textAlign: 'center' }}>
            {bookings && bookings.length}
          </CustomText>
          <CustomText style={styles.smallCenteredText}>
            {translate(
              messages.AllBookings.scope,
              messages.AllBookings.options,
            )}
          </CustomText>
        </View>
        <View style={styles.statusInfoContainer}>
          <CustomText style={{ textAlign: 'center' }}>
            {bookings && bookings?.filter((b) => b.status === 'booked').length}
          </CustomText>
          <CustomText style={styles.smallCenteredText}>
            {translate(messages.Booked.scope, messages.Booked.options)}
          </CustomText>
        </View>
        <View style={styles.statusInfoContainer}>
          <CustomText style={{ textAlign: 'center' }}>
            {bookings && bookings?.filter((b) => b.status === 'paid').length}
          </CustomText>
          <CustomText style={styles.smallCenteredText}>
            {translate(messages.Paid.scope, messages.Paid.options)}
          </CustomText>
        </View>
        <View style={styles.statusInfoContainer}>
          <CustomText style={{ textAlign: 'center' }}>
            {bookings &&
              bookings?.filter((b) => b.status === 'canceled').length}
          </CustomText>
          <CustomText style={styles.smallCenteredText}>
            {translate(messages.Cancelled.scope, messages.Cancelled.options)}
          </CustomText>
        </View>
      </View>
      <View>
        <CustomText
          style={{
            fontSize: theme.fontSizes.large,
            color: theme.colors.primary,
            marginBottom: theme.space.s,
          }}>
          {translate(messages.Notes.scope, messages.Notes.options)}:
        </CustomText>
        <CustomText>{client?.notes}</CustomText>
      </View>

      <RoundButton
        style={{ padding: theme.space.s, marginTop: theme.space.s }}
        title={translate(messages.Edit.scope, messages.Edit.options)}
        saveButton
        onPress={toggleEdit}
      />
      <BottomSheet
        visible={editEnabled}
        onBackButtonPress={() => {
          setEditEnabled(false);
        }}
        onBackdropPress={() => {
          setEditEnabled(false);
        }}>
        <>
          <ScrollView
            style={{
              backgroundColor: theme.colors.background,
              paddingHorizontal: theme.space.s,
              paddingTop: theme.insets.top,
              marginBottom: 75,
            }}>
            <View
              style={{
                width: '100%',
                height: 200,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  position: 'absolute',
                  width: 30,
                  height: 30,
                  right: 0,
                  top: 20,
                }}>
                <TouchableOpacity onPress={() => onOpen()}>
                  <IconComponent
                    iconSet="AntDesign"
                    name={'delete'}
                    size={30}
                    color={theme.colors.primary}
                  />
                </TouchableOpacity>
              </View>
              <View
                style={{
                  position: 'absolute',
                  width: 30,
                  height: 30,
                  left: 0,
                  top: 20,
                }}>
                <TouchableOpacity onPress={() => toggleEdit()}>
                  <IconComponent
                    iconSet="AntDesign"
                    name={'close'}
                    size={30}
                    color={theme.colors.primary}
                  />
                </TouchableOpacity>
              </View>
              {avatar !== null ? (
                <View
                  style={{
                    width: 130,
                    height: 130,
                    justifyContent: 'center',
                    alignItems: 'center',
                    shadowColor: '#000000',
                    shadowOffset: {
                      width: 0,
                      height: 7,
                    },
                    shadowOpacity: 0.21,
                    shadowRadius: 7.68,
                    elevation: 10,
                  }}>
                  <TouchableHighlight onPress={() => handleAvatarPress()}>
                    <Image
                      source={{ uri: avatar }}
                      style={{ width: 120, height: 120, borderRadius: 60 }}
                    />
                  </TouchableHighlight>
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
                    <TouchableHighlight onPress={() => handleCameraPress()}>
                      <IconComponent
                        iconSet="AntDesign"
                        name={'camera'}
                        size={30}
                        color={theme.colors.primary}
                      />
                    </TouchableHighlight>
                  </View>
                </View>
              ) : (
                <View
                  style={{
                    width: 130,
                    height: 130,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <TouchableHighlight onPress={() => handleAvatarPress()}>
                    <View
                      style={{
                        width: 120,
                        height: 120,
                        borderRadius: 60,
                        backgroundColor: 'white',
                        justifyContent: 'center',
                        alignItems: 'center',
                        shadowColor: '#000000',
                        shadowOffset: {
                          width: 0,
                          height: 7,
                        },
                        shadowOpacity: 0.21,
                        shadowRadius: 7.68,
                        elevation: 10,
                      }}>
                      <CustomText style={{ fontSize: 28, color: 'grey' }}>{`${
                        client?.name ? client?.name[0] : ''
                      }${
                        client?.surname ? client?.surname[0] : ''
                      }`}</CustomText>
                    </View>
                  </TouchableHighlight>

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
                    <TouchableHighlight onPress={() => handleCameraPress()}>
                      <IconComponent
                        iconSet="AntDesign"
                        name={'camera'}
                        size={30}
                        color={theme.colors.primary}
                      />
                    </TouchableHighlight>
                  </View>
                </View>
              )}
            </View>
            <ControlledTextInput
              name={'name'}
              label={'Name'}
              editable={editEnabled}
              errorMessage={errors.name?.message}
              showLabel
              staticHolder={'name'}
              control={control}
              keyboardType={'default'}
              value={client?.name}
              defaultValue={client?.name}
            />

            <ControlledTextInput
              name={'surname'}
              label={'Last Name'}
              editable={editEnabled}
              errorMessage={errors.surname?.message}
              showLabel
              staticHolder={'surname'}
              control={control}
              keyboardType={'default'}
              value={client?.surname}
              defaultValue={client?.surname}
            />
            <ControlledTextInput
              name={'phone'}
              label={'Phone'}
              editable={editEnabled}
              errorMessage={errors.phone?.message}
              showLabel
              staticHolder={'phone'}
              control={control}
              keyboardType={'phone-pad'}
              value={client?.phone}
              defaultValue={client?.phone}
            />
            <ControlledTextInput
              name={'email'}
              label={'Email'}
              editable={editEnabled}
              errorMessage={errors.email?.message}
              showLabel
              staticHolder={'email'}
              control={control}
              keyboardType={'email-address'}
              value={client?.email}
              defaultValue={client?.email}
            />
            <View style={{ marginTop: 40 }}>
              <List.Accordion
                style={{
                  borderWidth: 1,
                  borderColor: theme.colors.secondary,
                  backgroundColor: theme.colors.background,
                }}
                title="Email Notifications Preferences">
                {renderGDPR('email')}
              </List.Accordion>
            </View>
            <View style={{ marginTop: 40 }}>
              <List.Accordion
                title="SMS Notifications Preferences"
                style={{
                  borderWidth: 1,
                  borderColor: theme.colors.secondary,
                  backgroundColor: theme.colors.background,
                }}>
                {renderGDPR('sms')}
              </List.Accordion>
            </View>
            <ControlledTextInput
              name={'notes'}
              label={'Notes'}
              editable={editEnabled}
              multiline
              errorMessage={errors.notes?.message}
              showLabel
              inputStyle={{
                height: 120,
              }}
              staticHolder={'notes'}
              control={control}
              keyboardType={'default'}
              value={client?.notes}
              defaultValue={client?.notes}
            />
            <CustomText
              style={{ marginTop: 30, fontSize: 20, fontWeight: 'bold' }}>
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
              editable={editEnabled}
              errorMessage={errors.address?.message}
              showLabel
              staticHolder={'Address'}
              control={control}
              keyboardType={'default'}
              value={client?.address}
              defaultValue={address}
            />
            <ControlledTextInput
              name={'city'}
              label={'City'}
              editable={editEnabled}
              errorMessage={errors.city?.message}
              showLabel
              staticHolder={'City'}
              control={control}
              keyboardType={'default'}
              value={client?.address}
              defaultValue={city}
            />
            <ControlledTextInput
              name={'region_stage'}
              label={'Region / Stage'}
              editable={editEnabled}
              errorMessage={errors.region_stage?.message}
              showLabel
              staticHolder={'Region / Stage'}
              control={control}
              keyboardType={'default'}
              value={client?.address}
              defaultValue={region}
            />
            <ControlledTextInput
              name={'zipCode'}
              label={'Zip / Post Code'}
              editable={editEnabled}
              errorMessage={errors.zipCode?.message}
              showLabel
              staticHolder={'Zip / Post Code'}
              control={control}
              keyboardType={'default'}
              value={client?.postcode}
              defaultValue={client?.postcode}
            />
            <View style={{ height: 30, width: '100%' }}></View>
          </ScrollView>
          <View
            style={{
              width: '100%',
              height: 75,
              alignItems: 'center',
              position: 'absolute',
              backgroundColor: theme.colors.background,
              borderTopWidth: 1,
              borderTopColor: '#d8d8d8',
              bottom: 0,
              flexDirection: 'row',
              justifyContent: 'space-around',
            }}>
            <RoundButton
              saveButton
              style={{
                width: 150,
                height: 50,
                padding: theme.space.s,
                marginVertical: theme.space.s,
              }}
              title={'Cancel'}
              onPress={toggleEdit}
            />
            <RoundButton
              saveButton
              loading={loading.updateClient}
              disabled={loading.updateClient}
              style={{
                width: 150,
                height: 50,
                padding: theme.space.s,
                marginVertical: theme.space.s,
              }}
              title={'Save'}
              onPress={handleSubmit(saveChanges)}
            />
          </View>
        </>
      </BottomSheet>
    </ScrollView>
  );
};
export interface IActivityTabProps {}
const makeStyle = makeStyleSheet((theme) => ({
  statusInfoContainer: {
    flexDirection: 'column',
  },
  bigCenteredBoldText: {
    fontSize: 22,
    textAlign: 'center',
  },
  title: {
    alignSelf: 'flex-start',
    paddingVertical: theme.space.m,
    fontSize: theme.fontSizes.medium,
    fontWeight: '500',
    color: theme.colors.primary,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 50,
    resizeMode: 'cover',
  },
  icon: {
    fontSize: 24,
  },
  pickerItem: {
    color: theme.colors.textColor,
  },
  smallText: {
    fontSize: 12,
    paddingTop: 5,
  },
  smallCenteredText: {
    fontSize: 12,
    paddingTop: 5,
    textAlign: 'center',
  },
  infoListItem: {
    flexDirection: 'row',
  },
  salesAndOutstandingAmounts: {
    marginVertical: 30,
    flexDirection: 'row',
    marginLeft: '3%',
  },
  totalSales: {
    width: '50%',
    alignItems: 'center',
  },
  balanceContainer: {
    marginLeft: '15%',
    alignItems: 'center',
    color: theme.colors.textColor,
  },
  outstanding: {
    color: theme.colors.textColor,
  },
  balance: {
    color: theme.colors.primary,
  },
  appointmentDetailsContainer: {
    marginVertical: 25,
    flex: 1,
    marginHorizontal: theme.dimensions.width * 0.1,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  emailNotificationsExplodeButton: {
    marginTop: 40,
    marginBottom: 5,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  smsNotificationsExplodeButton: {
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  notificationItem: {
    paddingHorizontal: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  picker: {
    backgroundColor: theme.colors.background,
    color: theme.colors.textColor,
  },
}));
export default AboutTab;
