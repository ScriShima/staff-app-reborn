import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import useTheme from 'hooks/useTheme';
import { ScrollView } from 'native-base';
import ControlledTextInput from 'components/ControlledTextInput';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectLead,
  selectLeadsStatus,
  selectLoading,
} from 'containers/CurrentLead/slice/selectors';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { selectLocations } from 'containers/Locations/slice/selectors';
import { Picker } from '@react-native-picker/picker';
import CustomText from 'components/CustomText';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { selectStaffList } from 'containers/StaffList/slice/selectors';
import { RoundButton } from 'components/RoundButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import IconComponent from 'components/IconComponent/IconComponent';
import {
  addLeadAction,
  updateLeadProfile,
} from 'containers/CurrentLead/slice/actions';
import DatePickerComponent from 'screens/staff/Appointment/components/DatePicker';

const EditLeadContactCard: React.FC<IEditLeadContactCard> = (props) => {
  const theme = useTheme();
  const style = makeStyle();
  const lead = useSelector(selectLead);
  const staffList = useSelector(selectStaffList);
  const leadsStatus = useSelector(selectLeadsStatus);
  const navigation = useNavigation();
  const customFields = lead?.custom_fields;
  const dispatch = useDispatch();
  const treatmentInterest =
    customFields && customFields['Treatment Interest']
      ? customFields['Treatment Interest'].split(', ')
      : [];
  const {
    handleSubmit,
    formState: { errors },
    control,
  } = useForm({ mode: 'onChange', resolver: yupResolver(schema) });
  const route = useRoute();
  const selectedInterests = route.params?.selectedInterestsList || [];
  const addLeadRoute = route.params?.addLead || undefined;

  const location = useSelector(selectLocations);
  const loading = useSelector(selectLoading);
  const [closeOnLoad, setCloseOnLoad] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState();
  const [selectedOwener, setSelectedOwener] = useState();
  const [selectedStage, setSelectedStage] = useState();
  const [addLeadState, setaddLeadState] = useState();

  const [selectedDate, setSelectedDate] = useState(new Date());
  useEffect(() => {
    lead?.dob !== undefined
      ? setSelectedDate(new Date(lead?.dob))
      : setSelectedDate(new Date());

    if (location && location.length > 0 && selectedLocation === undefined) {
      if (lead?.salon_id) {
        console.log(lead?.salon_id);
        const foundLocation = location.find(
          (location) => location.id === lead?.salon_id,
        );
        setSelectedLocation(foundLocation?.id);
      } else {
        setSelectedLocation(location[0]?.id);
      }
    }

    if (staffList && staffList.length > 0 && selectedOwener === undefined) {
      if (lead?.owned_by) {
        const foundOwner = staffList.find(
          (owner) => owner.id === lead?.owned_by,
        );
        console.log(foundOwner, 'foundOw');
        setSelectedOwener(foundOwner?.id);
      } else {
        setSelectedOwener(staffList[0]?.id);
      }
    }

    if (leadsStatus && leadsStatus.length > 0 && selectedStage === undefined) {
      if (lead?.lead_status_id) {
        const foundStatus = leadsStatus.find(
          (status) => status.id === lead?.lead_status_id,
        );
        setSelectedStage(foundStatus.id);
      } else {
        setSelectedStage(leadsStatus[0]?.id);
      }
    }
  }, []);

  // new Date(lead?.dob) || new Date(),
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 18);
  const minDate = new Date();
  minDate.setFullYear(minDate.getFullYear() - 100);
  useEffect(() => {
    if (addLeadRoute !== undefined) {
      setaddLeadState(addLeadRoute);
    }
  }, [addLeadRoute]);
  const [selectedInterestsList, setSelectedInterestsList] = useState(
    treatmentInterest[0]?.split(','),
  );

  useEffect(() => {
    const filteredInterest = selectedInterests?.filter(
      (item) => item.trim() !== '',
    );
    if (selectedInterests && selectedInterests.length > 0) {
      setSelectedInterestsList(filteredInterest);
    }
  }, [selectedInterests]);

  useEffect(() => {
    if (!loading.updateLead && closeOnLoad) {
      navigation.navigate(SCREENS.LEADS as never);
    }
  }, [addLeadState === 'addLead' ? loading.addLead : loading.updateLead]);

  function updateChanges(payload: any) {
    console.log(selectedDate.toISOString().split('T')[0], 'SELECTED DATE');
    if (addLeadState === 'addLead') {
      dispatch(
        addLeadAction({
          payload: {
            name: payload.name,
            surname: payload.surname,
            phone: payload.phoneNumber,
            email: payload.email,
            postcode: payload.postcode,
            address: payload.address,
            description: payload.description,
            owned_by: selectedOwener,
            amount: payload.leadAmount || 0,
            lead_status_id: selectedStage,
            salon_id: selectedLocation,
            treatment_interest: selectedInterestsList || '',
            dob: selectedDate.toISOString().split('T')[0],
          },
        }),
      );
    } else {
      dispatch(
        updateLeadProfile({
          payload: {
            lead_id: lead?.id,
            name: payload.name,
            surname: payload.surname,
            phone: payload.phoneNumber,
            email: payload.email,
            postcode: payload.postcode,
            address: payload.address,
            description: payload.description,
            owned_by: selectedOwener,
            amount: payload.leadAmount,
            lead_status_id: selectedStage,
            salon_id: selectedLocation,
            treatment_interest: selectedInterestsList,
            dob: selectedDate.toISOString().split('T')[0],
          },
        }),
      );
    }
    setCloseOnLoad(true);
  }

  return (
    <>
      <ScrollView
        style={{
          backgroundColor: theme.colors.background,
          paddingHorizontal: theme.space.s,
          paddingTop: theme.insets.top,
          marginBottom: 80,
        }}>
        <ControlledTextInput
          name={'name'}
          label={'Name'}
          errorMessage={errors.name?.message}
          showLabel
          staticHolder={'name'}
          control={control}
          keyboardType={'default'}
          value={addLeadState === 'addLead' ? '' : lead?.name}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.name}
        />
        <ControlledTextInput
          name={'surname'}
          label={'Surname'}
          errorMessage={errors.surname?.message}
          showLabel
          staticHolder={'surname'}
          control={control}
          keyboardType={'default'}
          value={addLeadState === 'addLead' ? '' : lead?.surname}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.surname}
        />
        <ControlledTextInput
          name={'phoneNumber'}
          label={'Phone Number'}
          errorMessage={errors.phone?.message}
          showLabel
          staticHolder={'phone number'}
          control={control}
          keyboardType={'phone-pad'}
          value={addLeadState === 'addLead' ? '' : lead?.phone}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.phone}
        />
        <ControlledTextInput
          name={'email'}
          label={'Email'}
          errorMessage={errors.email?.message}
          showLabel
          staticHolder={'email'}
          control={control}
          keyboardType={'default'}
          value={addLeadState === 'addLead' ? '' : lead?.email}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.email}
        />
        <ControlledTextInput
          name={'postcode'}
          label={'Post Code'}
          errorMessage={errors.postcode?.message}
          showLabel
          staticHolder={'post code'}
          control={control}
          keyboardType={'default'}
          value={addLeadState === 'addLead' ? '' : lead?.postcode}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.postcode}
        />
        <ControlledTextInput
          multiline
          name={'address'}
          label={'Address'}
          errorMessage={errors.address?.message}
          showLabel
          staticHolder={'post code'}
          control={control}
          keyboardType={'default'}
          value={addLeadState === 'addLead' ? '' : lead?.address}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.address}
        />
        <ControlledTextInput
          multiline
          name={'description'}
          label={'Description'}
          errorMessage={errors.description?.message}
          showLabel
          staticHolder={'desription'}
          control={control}
          keyboardType={'default'}
          value={addLeadState === 'addLead' ? '' : lead?.description}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.description}
        />
        <CustomText style={style.customText}>Deal location</CustomText>
        <Picker
          selectedValue={selectedLocation}
          onValueChange={(itemValue) => {
            setSelectedLocation(itemValue);
          }}>
          {location?.map((item: any, index: number) => (
            <Picker.Item key={index} label={item.title} value={item.id} />
          ))}
        </Picker>
        <CustomText style={style.customText}>Deal owner</CustomText>
        <Picker
          selectedValue={selectedOwener}
          onValueChange={(itemValue) => {
            setSelectedOwener(itemValue);
          }}>
          {staffList?.map((item: any, index: number) => (
            <Picker.Item
              key={index}
              label={item.nickname || item.name}
              value={item.id}
            />
          ))}
        </Picker>
        <CustomText style={style.customText}>Deal stage</CustomText>
        <Picker
          selectedValue={selectedStage}
          onValueChange={(itemValue) => {
            setSelectedStage(itemValue);
          }}>
          {leadsStatus?.map((item: any, index: number) => (
            <Picker.Item key={index} label={item.name} value={item.id} />
          ))}
        </Picker>
        <ControlledTextInput
          name={'leadAmount'}
          label={'Lead Amount'}
          errorMessage={errors.amount?.message}
          showLabel
          staticHolder={'amount'}
          control={control}
          keyboardType={'number-pad'}
          value={addLeadState === 'addLead' ? '' : lead?.amount}
          defaultValue={addLeadState === 'addLead' ? '' : lead?.amount}
        />
        <CustomText
          style={{
            alignSelf: 'flex-start',
            paddingVertical: theme.space.m,
            fontSize: theme.fontSizes.medium,
            fontWeight: '500',
            color: theme.colors.primary,
            marginBottom: -60,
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
        <View
          style={{
            width: '100%',
            height: 70,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
            marginTop: 20,
          }}>
          <TouchableOpacity
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'center',
            }}
            onPress={() =>
              navigation.navigate(SCREENS.SELECT_INTERESTS as never, {
                selectedInterests: selectedInterestsList,
              })
            }>
            <TextInput
              editable={false}
              value={selectedInterestsList?.join(', ')}
              placeholder={'Select interests'}
              multiline
              style={{
                width: '100%',
                padding: theme.space.s,
                borderWidth: 1,
                borderColor: theme.colors.secondary,
                fontSize: theme.fontSizes.small,
                letterSpacing: 0.3,
                color: theme.colors.textColor,
              }}
            />
            <IconComponent
              style={{ position: 'absolute', right: 0, alignSelf: 'center' }}
              iconSet="Entypo"
              name="chevron-right"
              size={30}
              color={theme.colors.textColor}
            />
          </TouchableOpacity>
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
          style={{
            width: 150,
            height: 50,
            padding: theme.space.s,
            marginVertical: theme.space.s,
          }}
          title={'Cancel'}
          onPress={() => navigation.goBack()}
          saveButton
        />
        <RoundButton
          onPress={handleSubmit(updateChanges)}
          loading={
            addLeadState === 'addLead' ? loading.addLead : loading.updateLead
          }
          disabled={
            addLeadState === 'addLead' ? loading.addLead : loading.updateLead
          }
          style={{
            width: 150,
            height: 50,
            padding: theme.space.s,
            marginVertical: theme.space.s,
          }}
          title={'Save'}
          saveButton
        />
      </View>
    </>
  );
};

const makeStyle = makeStyleSheet((theme) => ({
  customText: {
    alignSelf: 'flex-start',
    paddingVertical: theme.space.m,
    fontSize: theme.fontSizes.medium,
    fontWeight: '500',
    color: theme.colors.primary,
  },
}));
export interface IEditLeadContactCard {}
export default EditLeadContactCard;
