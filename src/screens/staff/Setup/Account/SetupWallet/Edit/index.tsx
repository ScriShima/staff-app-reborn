import React, { useState, useEffect } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import { request } from 'utils';
import { useNavigation } from '@react-navigation/native';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { RoundButton } from 'components/RoundButton';
import { useSelector } from 'react-redux';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import validationSchema from './validationSchema';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';

const EditClientAccountBalance = ({
  route,
}: {
  route: {
    params: {
      balance: number;
      client_id: string;
    };
  };
}) => {
  const { balance, client_id: clientId } = route.params || {};

  const user = useSelector(selectUser);
  const theme = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [client, setClient] = useState();
  const navigation = useNavigation();

  const onSubmit = async (values) => {
    const staff_id = user.reference_data?.id;
    try {
      const {
        data: { data },
      } = await request.runAction('update_staff_clientAccountBalance', {
        client_id: clientId,
        staff_id: staff_id,
        new_balance_value: values.balance,
        new_balance_notes: values.notes,
      });

      Toast.show({
        text1: translate(
          messages.balanceEditSucces.scope,
          messages.balanceEditSucces.options,
        ),

        visibilityTime: 3000,
      });

      navigation.goBack();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const {
          data: { data },
        } = await request.runAction('get_client', {
          id: clientId,
        });

        setClient(data);
        setIsLoading(false);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [clientId]);

  useEffect(() => {
    if (!isLoading) {
      setValue('name', client ? client?.name + ' ' + client?.surname : '');
      setValue('phone', client?.phone);
      setValue('email', client?.email);
      setValue('balance', client?.balance);
      setValue('notes', client?.notes || '');
    }
  }, [isLoading]);

  const initialValues = {
    name: '',
    phone: '',
    email: '',
    new_value: '',
    notes: '',
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
  } = useForm({
    mode: 'onChange',
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema),
  });

  if (isLoading) return <ActivityIndicator size={'large'} />;
  if (!client)
    return (
      <View>
        <CustomText>There is no client available</CustomText>
      </View>
    );

  return (
    <>
      <ScrollView style={{ paddingHorizontal: theme.space.s }}>
        <ControlledTextInput
          name="name"
          showLabel
          label={translate(messages.name.scope, messages.name.options)}
          control={control}

          // inputProps={{ backgroundColor: palette.backgroundColor }}
        />
        <ControlledTextInput
          name="phone"
          showLabel
          label={translate(messages.phone.scope, messages.phone.options)}
          control={control}

          // inputProps={{ backgroundColor: palette.backgroundColor }}
        />
        <ControlledTextInput
          name="email"
          showLabel
          label={translate(messages.email.scope, messages.email.options)}
          control={control}

          // inputProps={{ backgroundColor: palette.backgroundColor }}
        />
        <ControlledTextInput
          name="balance"
          showLabel
          label={translate(messages.newValue.scope, messages.newValue.options)}
          control={control}
          keyboardType="numeric"
        />
        <ControlledTextInput
          name="notes"
          showLabel
          label={translate(messages.note.scope, messages.note.options)}
          multiline
          numberOfLines={4}
          control={control}
          placeholderTextColor={theme.colors.contrast}
          placeholder={translate(
            messages.BalanceAdjustment.scope,
            messages.BalanceAdjustment.options,
          )}
        />
      </ScrollView>

      <RoundButton
        saveButton
        style={{
          backgroundColor: theme.colors.primary,
          padding: theme.space.s,
          marginHorizontal: theme.space.s,
          marginVertical: theme.space.xxs,
        }}
        title={translate(messages.save.scope, messages.save.options)}
        onPress={handleSubmit(onSubmit)}
      />
      <RoundButton
        saveButton
        style={{
          padding: theme.space.s,
          marginHorizontal: theme.space.s,
          marginVertical: theme.space.xxs,
        }}
        title={translate(messages.cancel.scope, messages.cancel.options)}
        onPress={navigation.goBack}
      />
    </>
  );
};

export default EditClientAccountBalance;
