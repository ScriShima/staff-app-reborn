import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm, Controller } from 'react-hook-form';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { useNavigation } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import CustomText from 'components/CustomText';

const AddressDetailsScreen = ({
  route,
}: {
  route: {
    params: {
      addressObj: any;
    };
  };
}) => {
  const { addressObj } = route.params || {};
  const theme = useTheme();
  const styles = makeStyles();
  const navigation = useNavigation();

  const {
    handleSubmit,
    formState: { errors },
    setValue,
    control,
  } = useForm({
    defaultValues: {
      address: addressObj?.address,
      city: addressObj?.city,
      region: addressObj?.region,
      postcode: addressObj?.postcode,
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = async (payload: any) => {
    await AsyncStorage.setItem('@AddressData', JSON.stringify(payload));

    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View>
          <CustomText
            style={{
              fontSize: 20,
              fontWeight: '600',
              paddingVertical: 16,
            }}>
            Address Details
          </CustomText>
        </View>
        <ControlledTextInput
          name={'address'}
          label={'Address'}
          showLabel
          errorMessage={errors.address?.message}
          staticHolder={'address'}
          control={control}
          keyboardType={'default'}
          inputStyle={styles.input}
        />
        <ControlledTextInput
          name={'city'}
          label={'City'}
          showLabel
          errorMessage={errors.city?.message}
          staticHolder={'city'}
          control={control}
          keyboardType={'default'}
          inputStyle={styles.input}
        />
        <ControlledTextInput
          name={'region'}
          label={'Region / State'}
          showLabel
          errorMessage={errors.state?.message}
          staticHolder={'region'}
          control={control}
          keyboardType={'default'}
          inputStyle={styles.input}
        />
        <ControlledTextInput
          name={'postcode'}
          label={'Zip / Post Code'}
          showLabel
          errorMessage={errors.zip?.message}
          staticHolder={'zip'}
          control={control}
          keyboardType={'default'}
          inputStyle={styles.input}
        />
      </View>
      <RoundButton
        title="Save"
        saveButton
        style={styles.saveButton}
        onPress={handleSubmit(onSubmit)}
      />
    </SafeAreaView>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
    height: '90%',
    alignItems: 'center',
    paddingHorizontal: theme.space.l,
  },
  pickerContainer: {
    backgroundColor: theme.colors.background,
    borderWidth: 0.5,
    padding: 2,
    width: 350,
    borderRadius: 4,
    color: 'black',
    borderColor: 'grey',
    marginVertical: theme.space.xxxs,
  },
  picker: {
    backgroundColor: theme.colors.background,
    color: 'black',
  },
  input: {
    borderWidth: 0.5,
    padding: 8,
    width: 350,
    borderRadius: 4,
    borderColor: 'grey',
    marginVertical: theme.space.xxxs,
  },
  buttonHolder: {
    marginVertical: 24,
    width: '100%',
    alignItems: 'center',
  },
  saveButton: {
    // alignSelf: 'flex-end',
    borderRadius: 4,
    justifyContent: 'center',
    paddingVertical: theme.space.xs,
    marginHorizontal: theme.space.s,
    alignItems: 'center',
  },
}));

export default AddressDetailsScreen;
