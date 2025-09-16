import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import StaffList from './StaffList';
import { BottomSheet } from 'components/BottomSheet';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import useTheme from 'hooks/useTheme';
import { RoundButton } from 'components/RoundButton';
import { useDispatch, useSelector } from 'react-redux';
import {
  addStaffAction,
  getStaffAction,
  updateStaffBusinessDetailsAction,
} from 'containers/StaffList/slice/actions';
import { launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import AbsoluteIcon from 'components/AbsoluteIcon';
import { translate } from 'i18n';
import messages from './messages';
import { request } from 'utils';
import Avatar from 'components/Avatar';
import SelectDropdown from 'react-native-select-dropdown';
import AppStyle from 'theme/AppStyle';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';

const RNFS = require('react-native-fs');

export const WidgetSelectDropdown = ({
  title,
  data,
  onSelect,
  isDisabled,
  index,
}: {
  title?: string;
  data: string[];
  onSelect: (index: number) => void;
  isDisabled?: boolean;
  index?: number;
}) => {
  const theme = useTheme();
  return (
    <>
      {!!title && (
        <Text
          style={{
            alignSelf: 'flex-start',
            paddingVertical: theme.space.m,
            fontSize: theme.fontSizes.medium,
            fontWeight: '500',
            color: theme.colors.primary,
          }}>
          {title}
        </Text>
      )}
      <SelectDropdown
        buttonStyle={[
          AppStyle.selectDropdown,
          {
            backgroundColor: theme.colors.background,
            ...theme.defaultShadow,
          },
        ]}
        buttonTextStyle={[
          AppStyle.selectDropdownText,
          { color: theme.colors.textColor },
        ]}
        data={data}
        defaultValueByIndex={index ?? undefined}
        onSelect={onSelect}
        buttonTextAfterSelection={(selectedItem) => selectedItem}
        rowTextForSelection={(item) => item}
        disabled={isDisabled}
      />
    </>
  );
};

const StaffListScreen: React.FC<IStaffListScreenProps> = () => {
  const [chosenStaff, setChosenStaff] = useState<any | null>(null);
  const [avatar, setAvatar] = useState<string | undefined>();
  const [staffTypes, setStaffTypes] = useState<any[]>([]);
  const [locations, setLocations] = useState<any[]>([]);

  const theme = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {
    clearErrors,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
  } = useForm({
    mode: 'onChange',

    resolver: yupResolver(schema),
  });

  function onSubmit(payload: any) {
    if (!chosenStaff?.id) {
      dispatch(
        addStaffAction({
          ...payload,
          avatar,
          title: payload.name,
        }),
      );
    } else
      dispatch(
        updateStaffBusinessDetailsAction({
          ...payload,
          full_name: payload.name,
          avatar,
          password:
            payload.password === ''
              ? chosenStaff.password || undefined
              : payload.password,
          id: chosenStaff.id,
        }),
      );

    setChosenStaff(null);

    setValues({
      full_name: '',
      surname: '',
      nickname: '',
      phone: '',
      // biography: '',
      email: '',
      user_type_id: '',
      salon: '',
      password: '',
    });

    setTimeout(() => {
      dispatch(getStaffAction({}));
    }, 2000);
  }
  const createFormData = async (photo: any) => {
    const a = await RNFS.readFile(
      Platform.OS === 'ios'
        ? 'file:///' + photo.uri.replace('file://', '')
        : photo.uri,
      'base64',
    );

    return a;
  };

  // const handleAvatarPress = () => {
  //   launchImageLibrary({ mediaType: 'photo' }, async (response) => {
  //     if (response && response.assets && response.assets[0]) {
  //       const usrphoto = response.assets[0];
  //       setAvatar(await createFormData(usrphoto));
  //     }
  //   });
  // };

  async function getLocations() {
    try {
      const {
        data: { data },
      } = await request.runAction('get_locations', {});
      let locations = [];

      for (let i = 0; i < data.length; i++) {
        locations.push(data[i]);
      }

      setLocations(locations);
    } catch (e) {
      console.error(e);
    }
  }

  async function getStaffTypes() {
    try {
      const {
        data: { data },
      } = await request.runAction('get_staff_user_types', {});
      let types = [];

      for (let i = 0; i < data.length; i++) {
        types.push(data[i]);
      }

      setStaffTypes(types);
    } catch (e) {
      console.error(e);
    }
  }

  function setValues({
    full_name,
    surname,
    nickname,
    phone,
    // biography,
    email,
    user_type_id,
    salon,
    password,
    avatar,
  }: {
    full_name: string;
    surname: string;
    nickname: string;
    phone: string;
    // biography: string;
    email: string;
    user_type_id: string;
    salon: string;
    password?: string;
    avatar?: string;
  }) {
    clearErrors();
    setValue('name', full_name || '');
    setValue('surname', surname || '');
    setValue('nickname', nickname || '');
    setValue('phone', phone || '');
    // setValue('biography', biography || '');
    setValue('email', email || '');
    setValue('user_type_id', user_type_id || '');
    setValue('salon', salon || '');
    setValue('password', password || '');
    setAvatar(avatar);
  }

  useEffect(() => {
    getStaffTypes();
    getLocations();
  }, []);

  function goToShifts() {
    setChosenStaff(null);
    navigation.navigate(SCREENS.STAFF_SHIFTS, {
      staff_id: chosenStaff.id,
    });
  }
  function goToStaffServices() {
    setChosenStaff(null);
    navigation.navigate(SCREENS.STAFF_SERVICES, {
      staff_id: chosenStaff.id,
    });
  }

  const handleAvatarPress = () => {
    launchImageLibrary(
      { mediaType: 'photo', includeBase64: true },
      ({ didCancel, assets }) =>
        !didCancel && setAvatar(`data:image/png;base64,${assets[0]?.base64}`),
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StaffList
        onPress={(item) => {
          setChosenStaff(item);

          setValues({
            ...item,
            password: '',
          });
        }}
      />
      <AbsoluteIcon
        name={'plus'}
        onPress={() => {
          setChosenStaff({});
          setValues({
            full_name: '',
            surname: '',
            nickname: '',
            phone: '',
            // biography: '',
            email: '',
            user_type_id: '',
            salon: '',
            password: '',
          });
        }}
      />

      <BottomSheet
        visible={!!chosenStaff}
        onBackButtonPress={() => {
          setChosenStaff(null);
        }}
        onBackdropPress={() => {
          setChosenStaff(null);
        }}
        onDismiss={() => setChosenStaff(null)}>
        <ScrollView
          style={{
            backgroundColor: theme.colors.background,
            marginBottom: 75,
          }}>
          <View
            style={{
              paddingHorizontal: theme.space.s,
              paddingTop: theme.insets.top,
              paddingBottom: theme.insets.bottom,
            }}>
            <TouchableOpacity
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 120,
                marginVertical: theme.space.l,
              }}
              onPress={handleAvatarPress}>
              <Avatar
                title="Avatar"
                uri={avatar}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 120,
                  resizeMode: 'cover',
                  backgroundColor: 'lightgray',
                }}
                size={'medium'}
              />
            </TouchableOpacity>
            {/* {!!avatar && (
              <RoundButton
                saveButton
                title="Delete avatar"
                style={{
                  width: '50%',
                  alignSelf: 'center',
                  padding: theme.space.xs,
                  marginTop: theme.space.s,
                }}
                onPress={() => setAvatar(undefined)}></RoundButton>
            )} */}
            <ControlledTextInput
              name={'name'}
              label={'Name'}
              showLabel
              errorMessage={errors.name?.message}
              staticHolder={'name'}
              control={control}
              keyboardType={'default'}
              rounded
            />
            <ControlledTextInput
              name={'surname'}
              label={'Surname'}
              showLabel
              errorMessage={errors.surname?.message}
              staticHolder={'surname'}
              control={control}
              keyboardType={'default'}
              rounded
            />
            <ControlledTextInput
              name={'nickname'}
              label={'Nickname'}
              showLabel
              errorMessage={errors.nickname?.message}
              staticHolder={'nickname'}
              control={control}
              keyboardType={'default'}
              rounded
            />
            <ControlledTextInput
              name={'email'}
              label={'Email'}
              showLabel
              errorMessage={errors.nickname?.message}
              staticHolder={'email'}
              control={control}
              keyboardType={'email-address'}
              rounded
            />
            {!chosenStaff?.id && (
              <>
                <WidgetSelectDropdown
                  title={translate(messages.type.scope, messages.type.options)}
                  data={staffTypes.map((item) => item.title)}
                  onSelect={(index) => {
                    const staffType = staffTypes.find(
                      (el) => el.title === index,
                    );
                    setValue('user_type_id', staffType.id);
                  }}
                />
                <WidgetSelectDropdown
                  title={translate(
                    messages.location.scope,
                    messages.location.options,
                  )}
                  data={locations.map((item) => item.title)}
                  onSelect={(index) => {
                    const location = locations.find((el) => el.title === index);
                    setValue('salon', location.id);
                  }}
                />
              </>
            )}
            {console.log(errors.phone?.message)}
            <ControlledTextInput
              name={'phone'}
              label={'Phone'}
              showLabel
              errorMessage={errors.phone?.message}
              staticHolder={'phone'}
              control={control}
              keyboardType={'phone-pad'}
              rounded
            />
            <ControlledTextInput
              name={'password'}
              label={'Password'}
              showLabel
              errorMessage={errors.password?.message}
              staticHolder={'password'}
              control={control}
              keyboardType={'default'}
              rounded
            />
            {/* <ControlledTextInput
              inputStyle={{ height: 100 }}
              name={'biography'}
              label={'Biography'}
              showLabel
              errorMessage={errors.biography?.message}
              staticHolder={'biography'}
              control={control}
              keyboardType={'default'}
              rounded
              multiline
            /> */}
            {!!chosenStaff?.id && (
              <View
                style={{
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                  width: '100%',
                }}>
                <RoundButton
                  saveButton
                  style={{
                    width: 150,
                    marginVertical: theme.space.s,
                    paddingVertical: theme.space.s,
                    flexDirection: 'row',
                    justifyContent: 'center',
                  }}
                  onPress={goToShifts}
                  title="Shifts">
                  {/* <IconComponent
                    name="chevron-right"
                    iconSet="MaterialCommunityIcons"
                    color={theme.colors.background}
                    size={25}
                  /> */}
                </RoundButton>
                <RoundButton
                  saveButton
                  style={{
                    width: 150,
                    marginVertical: theme.space.s,
                    paddingVertical: theme.space.s,
                    flexDirection: 'row',
                    justifyContent: 'center',
                  }}
                  onPress={goToStaffServices}
                  title="Staff services">
                  {/* <IconComponent
                    name="chevron-right"
                    color={theme.colors.background}
                    iconSet="MaterialCommunityIcons"
                    size={25}
                  /> */}
                </RoundButton>
              </View>
            )}
          </View>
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
            onPress={() => {
              setChosenStaff(null);

              setValues({
                full_name: '',
                surname: '',
                nickname: '',
                phone: '',
                // biography: '',
                email: '',
                user_type_id: '',
                salon: '',
                password: '',
              });
            }}
          />
          <RoundButton
            saveButton
            style={{
              width: 150,
              height: 50,
              padding: theme.space.s,
              marginVertical: theme.space.s,
            }}
            onPress={handleSubmit(onSubmit)}
            title={chosenStaff?.id ? 'Save' : 'Add Staff'}
          />
        </View>
        {/* <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 10,
            backgroundColor: theme.colors.background,
            width: '100%',
          }}>
          <RoundButton
            saveButton
            style={{
              marginVertical: theme.space.s,
              paddingVertical: theme.space.s,
              paddingHorizontal: theme.space.m,
              position: 'absolute',
            }}
            onPress={() => {
              setChosenStaff(null);

              setValues({
                full_name: '',
                surname: '',
                nickname: '',
                phone: '',
                // biography: '',
                email: '',
                user_type_id: '',
                salon: '',
                password: '',
              });
            }}
            title={'Cancel'}></RoundButton>
          <RoundButton
            saveButton
            style={{
              marginVertical: theme.space.s,
              paddingVertical: theme.space.s,
              paddingHorizontal: theme.space.m,
            }}
            onPress={handleSubmit(onSubmit)}
            title={chosenStaff?.id ? 'Save' : 'Add Staff'}></RoundButton>
        </View> */}
      </BottomSheet>
    </SafeAreaView>
  );
};
export interface IStaffListScreenProps {}
export default StaffListScreen;
