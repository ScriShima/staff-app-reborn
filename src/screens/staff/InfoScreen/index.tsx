import React, { useCallback, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';

import { Picker } from '@react-native-picker/picker';
import DatePicker from 'react-native-date-picker';
import { useForm, Controller } from 'react-hook-form';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

import moment from 'moment';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import CustomText from 'components/CustomText';

const InfoScreen = ({ route }: { route: { params: { info: any } } }) => {
  const { info } = route.params || {};
  const theme = useTheme();
  const styles = makeStyles();
  const navigation = useNavigation();

  const [date, setDate] = useState(info?.dob ? new Date(info.dob) : new Date());
  const [open, setOpen] = useState(false);

  const initialValues = {
    sex: info?.sex || 'unknown',
    dob: info?.dob || '0',
  };

  const {
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    getValues,
  } = useForm({
    mode: 'onChange',
    defaultValues: initialValues,
  });

  const onSubmit = async (payload: any) => {
    await AsyncStorage.setItem('@infoData', JSON.stringify(payload));
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.holder}>
        <CustomText
          style={{ color: theme.colors.textColor, paddingVertical: 4 }}>
          Gender
        </CustomText>
      </View>
      <View style={styles.pickerContainer}>
        <Controller
          control={control}
          name={'sex'}
          render={({ field: { onChange, onBlur, value } }) => (
            <Picker
              style={styles.picker}
              itemStyle={styles.pickerItem}
              selectedValue={value}
              onValueChange={onChange}>
              <Picker.Item label="Male" value="m" />
              <Picker.Item label="Female" value="f" />
              <Picker.Item label="Gender-Neutral" value="gn" />
              <Picker.Item label="Gender-Fluid" value="gf" />
              <Picker.Item label="Trans-Masculine to Feminine" value="tmtf" />
              <Picker.Item label="Trans-Feminine to Masculine" value="tftm" />
              <Picker.Item label="Unknown" value="unknown" />
            </Picker>
          )}
        />
      </View>
      <View style={styles.holder}>
        <CustomText
          style={{ color: theme.colors.textColor, paddingVertical: 4 }}>
          Birthday
        </CustomText>
      </View>
      <TouchableOpacity onPress={() => setOpen(true)}>
        <CustomText
          style={{
            color: theme.colors.background,
            backgroundColor: theme.colors.primary,
            padding: theme.space.s,
            borderRadius: theme.space.xxs,
          }}>
          Set Birthday
        </CustomText>
      </TouchableOpacity>
      <Controller
        control={control}
        name={'dob'}
        render={({ field: { onChange, onBlur, value } }) => (
          <DatePicker
            mode="date"
            modal={true}
            open={open}
            date={date}
            onConfirm={(newDate) => {
              console.log(newDate);
              setOpen(false);
              onChange(newDate);
              setDate(newDate);
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
        )}
      />
      <View>
        <CustomText
          style={{
            color: theme.colors.textColor,
            paddingVertical: theme.space.m,
            paddingHorizontal: theme.space.xxs,
            borderWidth: 0.2,
          }}>
          {moment(date).format('dddd, MMMM Do YYYY')}
        </CustomText>
      </View>

      <RoundButton
        saveButton
        onPress={handleSubmit(onSubmit)}
        title="Save"
        style={[styles.saveButton]}></RoundButton>
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    padding: 8,
    height: '100%',
    width: '100%',
    paddingHorizontal: theme.space.s,
  },
  pickerContainer: {
    backgroundColor: theme.colors.background,
    borderWidth: 0.5,
    padding: 2,
    width: 350,
    borderRadius: 4,
    color: theme.colors.textColor,
    borderColor: 'grey',
    marginVertical: theme.space.xxxs,
  },
  picker: {
    backgroundColor: theme.colors.background,
    color: theme.colors.textColor,
  },
  holder: {
    paddingVertical: theme.space.xs,
  },
  buttonHolder: {
    marginVertical: 24,
    width: '100%',
    alignItems: 'center',
  },
  saveButton: {
    marginVertical: theme.space.m,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    paddingVertical: theme.space.xs,
    alignItems: 'center',
  },
  pickerItem: {
    color: theme.colors.textColor,
  },
}));

export default InfoScreen;
