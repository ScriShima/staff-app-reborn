import React from 'react';
import { translate } from 'i18n';
import messages from '../messages';
import { View } from 'react-native';
import { request } from 'utils';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { RoundButton } from 'components/RoundButton';
import { useNavigation } from '@react-navigation/native';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm } from 'react-hook-form';
import { schema } from './validationSchema';
import { yupResolver } from '@hookform/resolvers/yup';
import useTheme from 'hooks/useTheme';

const AddEditResourceCategory = ({
  route,
}: {
  route: { params: { cat?: { id: string; name: string; notes: string } } };
}) => {
  const { cat } = route.params || {};
  const navigation = useNavigation();
  const theme = useTheme();

  const handleEdit = async (values: any) => {
    try {
      const { data: res } = await request.runAction(
        !!cat
          ? 'update_staff_resource_category'
          : 'add_staff_resource_category',
        values,
      );

      if (res.status !== 'ok') {
        Toast.show({
          text1: translate(
            messages.notEditResCat.scope,
            messages.notEditResCat.options,
          ),
          visibilityTime: 3000,
        });
        return;
      }

      Toast.show({
        text1: translate(
          messages.resCatEditSuccess.scope,
          messages.resCatEditSuccess.options,
        ),

        type: 'success',
        visibilityTime: 3000,
      });

      navigation.goBack();
    } catch (e) {
      console.error('setup resources category edit', e);
    }
  };

  const initialValues = {
    id: cat?.id,
    name: cat?.name,
    notes: cat?.notes,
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
    resolver: yupResolver(schema),
  });

  return (
    <View style={{ paddingHorizontal: theme.space.s }}>
      <>
        <View>
          <ControlledTextInput
            showLabel
            label={translate(messages.name.scope, messages.name.options)}
            name={'name'}
            staticHolder="name"
            control={control}
          />
          <ControlledTextInput
            showLabel
            label={translate(messages.note.scope, messages.note.options)}
            name={'notes'}
            staticHolder="notes"
            control={control}
            multiline={true}
          />
        </View>
        <RoundButton
          style={{
            paddingVertical: theme.space.xs,
            marginVertical: theme.space.s,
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
      </>
    </View>
  );
};

export default AddEditResourceCategory;
