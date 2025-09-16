import React, { useEffect, useState } from 'react';
import { FooterButton } from '@clinic/components';
import { translate } from 'i18n';
import messages from '../messages';
import {
  ActivityIndicator,
  Dimensions,
  SafeAreaView,
  ScrollView,
  Text,
} from 'react-native';
import { WidgetSelectDropdown } from 'Components/Widgets';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { request } from 'utils';
import { useNavigation } from '@react-navigation/native';
import { yupResolver } from '@hookform/resolvers/yup';
import { schema } from './validationSchema';
import { useForm } from 'react-hook-form';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import ControlledTextInput from 'components/ControlledTextInput';
import { View } from 'react-native';
import { RoundButton } from 'components/RoundButton';
import FormPicker from 'components/FormPicker';
import useTheme from 'hooks/useTheme';

export const AddEditResource = ({
  route,
}: {
  route: { params: { resource: any } };
}) => {
  const theme = useTheme();
  const [locationList, setLocationList] = useState<string[]>();
  const [isLoading, setIsLoading] = useState(true);
  const { resource } = route.params || {};
  const navigation = useNavigation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const {
          data: { data },
        } = await request.runAction('get_locations', {});
        let locations: string[] = [];

        for (let i = 0; i < data.length; i++) {
          locations.push(data[i].title);
        }

        setLocationList(locations);
        setIsLoading(false);
      } catch (error) {
        console.error('Fetching data failed:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = async (values: any) => {
    values.is_required = Number(values.is_required);

    try {
      const { data: res } = await request.runAction(
        !resource ? 'add_staff_resource' : 'update_staff_resource',
        values,
      );

      if (res.status !== 'ok') {
        Toast.show({
          text1: translate(
            messages.notEditRes.scope,
            messages.notEditRes.options,
          ),

          type: 'error',
          visibilityTime: 3000,
        });
        return;
      }

      Toast.show({
        text1: translate(
          messages.editResSucces.scope,
          messages.editResSucces.options,
        ),

        type: 'success',
        visibilityTime: 3000,
      });

      navigation.goBack();
    } catch (e) {
      console.error('setup resources edit', e);
    }
  };

  const {
    register,
    handleSubmit,
    setValue,
    control,
    getValues,
    formState: { errors },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      id: resource.id,
      salon_id: resource.salon_id,
      name: resource.name,
      abbreviation: resource.abbreviation,
      display_order: resource.display_order,
      color: resource.color,
      notes: resource.notes,
      is_required: Boolean(resource.is_required),
    },
    resolver: yupResolver(schema),
  });

  if (isLoading) return <ActivityIndicator size={'large'} />;

  return (
    <SafeAreaView>
      <ScrollView style={{ paddingHorizontal: theme.space.s }}>
        <View>
          <FormPicker
            label={translate(
              messages.location.scope,
              messages.location.options,
            )}
            data={
              locationList?.map((item, index) => ({
                value: index,
                label: item,
              })) || []
            }
            selectedValue={getValues('salon_id')}
            onValueChange={(newValue) => {
              setValue('salon_id', newValue);
            }}
          />

          <ControlledTextInput
            showLabel // _WTI_: Name (Setup > Edit Resource)
            label={translate(messages.name.scope, messages.name.options)}
            name={'name'}
            staticHolder="name"
            control={control}
          />
          <ControlledTextInput
            showLabel // _WTI_: Abbreviation (Setup > Edit Resource)
            label={translate(
              messages.abbreviation.scope,
              messages.abbreviation.options,
            )}
            staticHolder="abbreviation"
            name={'abbreviation'}
            control={control}
          />
          <ControlledTextInput
            showLabel // _WTI_: Display Order (Setup > Edit Resource)
            label={translate(
              messages.disOrder.scope,
              messages.disOrder.options,
            )}
            name={'display_order'}
            staticHolder="display_order"
            control={control}
          />
          <ControlledTextInput
            showLabel // _WTI_: Colour (Setup > Edit Resource)
            label={translate(messages.colour.scope, messages.colour.options)}
            name={'color'}
            staticHolder="color"
            control={control}
          />
          <ControlledTextInput
            showLabel // _WTI_: Notes (Setup > Edit Resource)
            label={translate(messages.note.scope, messages.note.options)}
            name={'notes'}
            staticHolder="notes"
            control={control}
            multiline={true}
          />
          <View style={{ flexDirection: 'row', marginVertical: theme.space.s }}>
            <BouncyCheckbox
              isChecked={getValues('is_required')}
              onPress={(bool) =>
                setValue('is_required', bool)
              }></BouncyCheckbox>
            <Text>
              {translate(messages.reqRes.scope, messages.reqRes.options)}
            </Text>
          </View>
        </View>
        <RoundButton
          style={{
            paddingVertical: theme.space.xs,
            marginBottom: theme.space.s,
          }}
          saveButton
          title={translate(messages.save.scope, messages.save.options)}
          onPress={handleSubmit(handleEdit)}
        />
        <RoundButton
          style={{ paddingVertical: theme.space.xs }}
          saveButton
          title={translate(messages.cancel.scope, messages.cancel.options)}
          onPress={navigation.goBack}
        />
      </ScrollView>
    </SafeAreaView>
  );
};
