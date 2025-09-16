import React, { useState } from 'react';
import { View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';

import { validationSchema } from './validationSchema';

import reducer from '../../ServiceCategory/reducer';
import saga from '../../ServiceCategory/saga';
import { createStructuredSelector } from 'reselect';
import {
  makeSelectLoading,
  makeSelectError,
  makeSelectServiceSectionsList,
} from '../../ServiceCategory/selectors';
import { useDispatch, useSelector } from 'react-redux';
import {
  addServiceCategoryAction,
  getServiceSectionsAction,
} from '../../ServiceCategory/actions';
import { useEffect } from 'react';

import { translate } from 'i18n';
import messages from '../messages';
import { RoundButton } from 'components/RoundButton';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import ControlledTextInput from 'components/ControlledTextInput';
import FormPicker from 'components/FormPicker';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import useTheme from 'hooks/useTheme';
import useAddCategorySlice from 'containers/ServiceCategory';
import CustomText from 'components/CustomText';

// To add service categoy:
// Call name: add_service_category
//   $requirements = [
//             "section_id" , required, => get_product_sections_list
//             "title", string, required,
//             "category",
//             "image_url",
//             "icon_url",
//             "display_order"
//         ];

const stateSelector = createStructuredSelector({
  loading: makeSelectLoading,
  error: makeSelectError,
  serviceSectionsList: makeSelectServiceSectionsList,
});

export const AddCategory = () => {
  const theme = useTheme();
  useAddCategorySlice();

  const [sectionId, setSectionId] = useState();

  /* eslint-disable no-unused-vars */
  const { serviceSectionsList, loading, error } = useSelector(stateSelector);
  const dispatch = useDispatch();
  /* eslint-enable no-unused-vars */

  const insets = useSafeAreaInsets();

  useEffect(() => {
    dispatch(getServiceSectionsAction());
  }, []);

  const onSubmit = (values: any) => {
    dispatch(
      addServiceCategoryAction({
        ...values,
      }),
    );
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    control,
  } = useForm({
    mode: 'onChange',

    resolver: yupResolver(validationSchema),
  });

  return (
    <View
      style={{
        paddingHorizontal: theme.space.s,
        justifyContent: 'space-between',
        flex: 1,
      }}>
      <>
        <View>
          <ControlledTextInput
            name="title"
            staticHolder="title"
            showLabel
            label={translate(
              messages.categoryTitle.scope,
              messages.categoryTitle.options,
            )}
            control={control}
          />

          <FormPicker
            label={translate(messages.section.scope, messages.section.options)}
            selectedValue={sectionId}
            onValueChange={(section) => {
              setValue('section_id', section);
              setSectionId(section);
            }}
            data={serviceSectionsList}
          />
          <BouncyCheckbox
            size={25}
            textComponent={
              <CustomText style={{ marginLeft: theme.space.s }}>
                {translate(
                  messages.displayOn.scope,
                  messages.displayOn.options,
                )}
              </CustomText>
            }
            fillColor={theme.colors.primary}
            onPress={(bool) => {
              setValue('display_order', bool ? 'true' : 'false');
            }}
            style={{ padding: 8 }}
          />
        </View>
      </>
      <RoundButton
        title={
          loading
            ? translate(messages.loading.scope, messages.loading.options)
            : translate(messages.save.scope, messages.save.options)
        }
        onPress={handleSubmit(onSubmit)}
        saveButton
        style={{
          padding: theme.space.s,
          marginBottom: theme.space.s + theme.insets.bottom,
        }}
        disabled={loading}
      />
    </View>
  );
};

export default AddCategory;
