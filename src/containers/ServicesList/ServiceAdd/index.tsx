import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, ScrollView } from 'react-native';

import validationSchema from './validationSchema';
import { SafeAreaView } from 'react-native';

import { translate } from 'i18n';

import messages from '../messages';
import { request } from 'utils';
import { useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import ControlledTextInput from 'components/ControlledTextInput';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { RoundButton } from 'components/RoundButton';
import Separator from 'components/Separator';
import FormPicker from 'components/FormPicker';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import CustomText from 'components/CustomText';

export default function ServiceAdd({
  route,
}: {
  route: { params: { item: any } };
}) {
  const { item } = route.params;

  const navigation = useNavigation();
  const theme = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  const [categories, setCategories] = useState<
    {
      value: number;
      label: string;
    }[]
  >([]);
  const [locations, setLocations] = useState<
    {
      value: number;
      label: string;
    }[]
  >([]);
  const [taxRates, setTaxRates] = useState<
    {
      value: number;
      label: string;
    }[]
  >([]);

  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [resourceCategories, setResourceCategories] = useState([]);

  const [selectedLocation, setSelectedLocation] = useState();
  const [selectedCategories, setSelectedCategories] = useState();
  const [salonId, setSalonId] = useState();
  const [selectedTaxRate, setSelectedTaxRate] = useState();
  const [selectedCategoryId, setSelectedCategoryId] = useState();
  const [obSelectedCategoryId, setObSelectedCategoryId] = useState();

  useEffect(() => {
    if (!isLoadingCategories && resourceCategories?.length) {
      setObSelectedCategoryId(-1);
      setSelectedCategoryId(-1);

      setValue('resource_category_id', -1);
      setValue('ob_resource_category_id', -1);
    }
  }, [isLoadingCategories]);

  useEffect(() => {
    if (isLoading) return;

    setValue('title', item?.title || '');
    setValue('ob_desc', item?.ob_desc || '');

    setValue('salon_id', item?.salon_id || (locations && locations[0]?.value));
    setValue('duration', item?.duration || 0);
    setValue('price_no_tax', 0);
    setValue('price', item?.price || 0);
    setValue('tax_id', item?.tax_id || (taxRates && taxRates[0]?.value));
    setValue(
      'resource_category_id',
      item?.resource_category_id ||
        (resourceCategories && resourceCategories[0]?.value),
    );
    setValue(
      'ob_resource_category_id',
      item?.ob_resource_category_id ||
        (resourceCategories && resourceCategories[0]?.value),
    );
    setValue('ob_shop_enabled', item?.ob_shop_enabled || '');
    setValue('open_price_enabled', item?.open_price_enabled || '');

    setValue(
      'services_category_id',
      item?.services_category_id || categories[0]?.value,
    );
    setSelectedLocation(item?.salon_id || (locations && locations[0]?.value));
    setSelectedTaxRate(item?.tax_id || (taxRates && taxRates[0]?.value));
    setSelectedCategories(item?.services_category_id || categories[0]?.value);
    setObSelectedCategoryId(
      item?.ob_resource_category_id ||
        (resourceCategories && resourceCategories[0]?.value),
    );
    setSelectedCategoryId(
      item?.resource_category_id ||
        (resourceCategories && resourceCategories[0]?.value),
    );
  }, [isLoading]);

  useEffect(() => {
    async function getCategories() {
      try {
        const {
          data: { data },
        } = await request.runAction('get_staff_categories_list', {});
        setCategories([
          ...data.map(
            (e: {
              category_id: any;
              section_label: any;
              category_title: any;
            }) => ({
              value: e.category_id,
              label: `${e.section_label} | ${e.category_title}`,
            }),
          ),
        ]);
      } catch (e) {
        console.error(
          `StaffMode > Staff > Add runAction(get_staff_categories_list): ${e}`,
        );
      }
    }

    async function getLocations() {
      try {
        const {
          data: { data },
        } = await request.runAction('get_locations', {}); // TODO: filter by location!!

        const formattedLocations = data.map(({ id, title }) => ({
          value: id,
          label: title,
        }));

        setLocations(formattedLocations);
        setSelectedLocation(formattedLocations[0].value);
      } catch (e) {
        console.error(`StaffMode > Staff > Add runAction(get_locations): ${e}`);
      }
    }

    async function getTaxRates() {
      try {
        const {
          data: { data },
        } = await request.runAction('get_staff_tax_rates', {});

        if (data.length === 0) {
          setTaxRates([{ value: '', label: 'No rate', rate: '0' }]);
          return;
        }

        setTaxRates(
          data?.map(({ id, name, value }) => {
            const rate = parseFloat(value).toFixed(2);

            if (data.length === 0) {
              setTaxRates([{ value: '', label: 'No rate', rate: '0' }]);
              return;
            }

            return {
              label: `${name} (${rate} %)`,
              value: id,
              rate: rate / 100,
            };
          }),
        );
      } catch (e) {
        console.error(
          `StaffMode > Staff > Add runAction(get_staff_tax_rates): ${e}`,
        );
      }
    }

    async function getData() {
      await Promise.all([getCategories(), getLocations(), getTaxRates()]);

      setIsLoading(false);
    }

    getData();
  }, []);

  useEffect(() => {
    if (item?.tax_id) {
      const tax_id = item.tax_id || (taxRates && taxRates[0]?.value);

      setSelectedTaxRate(tax_id);
      setValue('tax_id', tax_id);

      handlePriceChange(
        'price_no_tax',
        getValues('price_no_tax').toString(),
        taxRates.find(({ value }) => tax_id === value)?.rate || 0,
      );
    }
  }, []);

  useEffect(() => {
    if (!!item?.tax_id && !isLoading && item?.price) {
      const tax_id = item.tax_id || (taxRates && taxRates[0]?.value);
      setValue('price', item.price);

      handlePriceChange(
        'price',
        item.price,
        taxRates.find(({ value }) => tax_id === value)?.rate || 0.19,
      );
    }
  }, [isLoading]);

  useEffect(() => {
    async function getResources(locationId: never) {
      try {
        const {
          data: { data },
        } = await request.runAction('get_staff_resources', {
          salon_id: locationId,
        });

        if (data !== 'no data found') {
          setResourceCategories([
            { value: -1, label: `Default` },
            ...data?.map(({ id, name }) => ({ value: id, label: name })),
          ]);
        }

        setIsLoadingCategories(false);
      } catch (e) {
        console.error(e);
      }
    }

    if (selectedLocation) {
      getResources(selectedLocation);
    }
  }, [selectedLocation]);

  const handlePriceChange = (fieldName: string, value: string, tax: number) => {
    const formattedValue = parseFloat(value);

    if (Number.isNaN(formattedValue)) {
      setValue('price', '');
      setValue('price_no_tax', '');

      return;
    }

    if (fieldName === 'price_no_tax') {
      const newPrice = formattedValue + tax * formattedValue;
      setValue('price', newPrice.toFixed(2));
    } else {
      const newPrice = formattedValue / (1 + tax);

      setValue('price_no_tax', newPrice.toFixed(2));
    }
  };

  const onSubmit = async (values: {
    title: any;
    ob_desc: any;
    services_category_id: any;
    salon_id: any;
    duration: any;
    price: any;
    tax_id: any;
    resource_category_id: any;
    ob_resource_category_id: any;
    ob_shop_enabled: any;
    open_price_enabled: any;
  }) => {
    try {
      console.log(!item ? 'add_staff_service' : 'update_service');
      const { data: res } = await request.runAction(
        !item ? 'add_staff_service' : 'update_service',
        {
          id: item?.id || null,
          title: values.title,
          ob_desc: values.ob_desc,
          services_category_id: values.services_category_id,
          salon_id: values.salon_id,
          duration: values.duration,
          price: values.price,
          buy_price: values.price,
          tax_id: values.tax_id,
          resource_category_id: values.resource_category_id,
          ob_resource_category_id: values.ob_resource_category_id,
          ob_shop_enabled: values.ob_shop_enabled,
          open_price_enabled: values.open_price_enabled,
        },
      );
      if (res.type === 'success') {
        Toast.show({
          text1: translate(
            messages.serviceSucc.scope,
            messages.serviceSucc.options,
          ),
          visibilityTime: 3000,
        });
        navigation.goBack();
      } else {
        Toast.show({
          text1: translate(
            messages.thisService.scope,
            messages.thisService.options,
          ),
          type: 'error',
          visibilityTime: 3000,
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const initialValues = {
    title: item?.title || '',
    ob_desc: item?.ob_desc || '',
    services_category_id: item?.services_category_id || categories[0]?.value,
    salon_id: item?.salon_id || (locations && locations[0]?.value),

    duration: item?.duration || 0,
    price_no_tax: 0,
    price: item?.price || 0,
    tax_id: item?.tax_id || (taxRates && taxRates[0]?.value),

    resource_category_id:
      item?.resource_category_id ||
      (resourceCategories && resourceCategories[0]?.value),
    ob_resource_category_id:
      item?.ob_resource_category_id ||
      (resourceCategories && resourceCategories[0]?.value),
    ob_shop_enabled: item?.ob_shop_enabled || '',
    open_price_enabled: item?.open_price_enabled || '',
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
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema),
  });

  if (isLoading) return <ActivityIndicator></ActivityIndicator>;

  return (
    <View
      style={{
        flex: 1,
      }}>
      <>
        <ScrollView
          style={{ paddingHorizontal: theme.space.s, marginBottom: 70 }}>
          <ControlledTextInput
            name="title"
            label={translate(
              messages.serviceTitle.scope,
              messages.serviceTitle.options,
            )}
            staticHolder={'title'}
            showLabel
            keyboardType={'default'}
            control={control}
          />

          <ControlledTextInput
            name="ob_desc"
            label={translate(
              messages.onlineBookDesc.scope,
              messages.onlineBookDesc.options,
            )}
            staticHolder={'Description'}
            showLabel
            control={control}
            multiline
            style={{ height: 100 }}
          />
          <FormPicker
            label={translate(
              messages.category.scope,
              messages.category.options,
            )}
            selectedValue={selectedCategories}
            onValueChange={(newValue) => {
              setSelectedCategories(newValue);
              setValue('services_category_id', newValue);
            }}
            data={categories}
          />

          <FormPicker
            label={translate(
              messages.location.scope,
              messages.location.options,
            )}
            selectedValue={salonId}
            onValueChange={(newValue) => {
              setSalonId(newValue);
              setValue('salon_id', newValue);
            }}
            data={locations}
          />

          <ControlledTextInput
            name="duration"
            label={translate(
              messages.duration.scope,
              messages.duration.options,
            )}
            staticHolder={'Duration'}
            keyboardType="number-pad"
            showLabel
            control={control}
          />

          <ControlledTextInput
            name="price_no_tax"
            label={translate(
              messages.priceExcl.scope,
              messages.priceExcl.options,
            )}
            value={getValues('price_no_tax')}
            staticHolder={'Price Excluding Tax'}
            showLabel
            control={control}
            keyboardType="number-pad"
            onChange={(newValue: string) => {
              const tax_id = getValues('tax_id');

              handlePriceChange(
                'price_no_tax',
                newValue.nativeEvent.text,
                taxRates.find(({ value }) => tax_id === value)?.rate || 0.19,
              );
            }}
          />

          <ControlledTextInput
            name="price"
            label={translate(
              messages.priceIncl.scope,
              messages.priceIncl.options,
            )}
            staticHolder={'Price Including Tax'}
            showLabel
            value={getValues('price')}
            control={control}
            keyboardType="number-pad"
            onChange={(newValue) => {
              const tax_id = getValues('tax_id');
              handlePriceChange(
                'price',
                newValue.nativeEvent.text,
                taxRates.find(({ value }) => tax_id === value)?.rate || 0,
              );
            }}
          />

          <FormPicker
            label={translate(messages.taxRate.scope, messages.taxRate.options)}
            data={taxRates}
            selectedValue={selectedTaxRate}
            onValueChange={(newValue) => {
              setSelectedTaxRate(newValue);
              setValue('tax_id', newValue);

              if (
                !!Number(getValues('price')) &&
                !Number(getValues('price_no_tax').toString())
              )
                return;

              handlePriceChange(
                'price_no_tax',
                getValues('price_no_tax').toString(),
                taxRates.find(({ value }) => newValue === value)?.rate || 0,
              );
            }}
          />

          {/*/!* CULORI *!/*/}

          {isLoadingCategories ? (
            <ActivityIndicator color={theme.colors.primary} />
          ) : (
            <FormPicker
              label={translate(
                messages.resourceCat.scope,
                messages.resourceCat.options,
              )}
              selectedValue={obSelectedCategoryId}
              onValueChange={(newValue) => {
                setObSelectedCategoryId(newValue);
                setValue('ob_resource_category_id', newValue);
              }}
              data={resourceCategories}
            />
          )}

          {isLoadingCategories ? (
            <ActivityIndicator color={theme.colors.primary} />
          ) : (
            <FormPicker
              label={translate(
                messages.onlineBookResCat.scope,
                messages.onlineBookResCat.options,
              )}
              selectedValue={selectedCategoryId}
              onValueChange={(newValue) => {
                setSelectedCategoryId(newValue);
                setValue('resource_category_id', newValue);
              }}
              data={resourceCategories}
            />
          )}
          <BouncyCheckbox
            size={25}
            textComponent={
              <CustomText style={{ marginLeft: theme.space.s }}>
                {translate(
                  messages.allowService.scope,
                  messages.allowService.options,
                )}
              </CustomText>
            }
            isChecked={getValues('ob_shop_enabled') === '0' ? false : true}
            fillColor={theme.colors.primary}
            onPress={(bool) => {
              setValue('ob_shop_enabled', bool ? '1' : 'false');
            }}
            style={{ padding: 8 }}
          />
          <BouncyCheckbox
            size={25}
            textComponent={
              <CustomText style={{ marginLeft: theme.space.s }}>
                {translate(messages.askPrice.scope, messages.askPrice.options)}
              </CustomText>
            }
            isChecked={getValues('open_price_enabled') === '0' ? false : true}
            fillColor={theme.colors.primary}
            onPress={(bool) => {
              setValue('open_price_enabled', bool ? '1' : 'false');
            }}
            style={{ padding: 8, marginBottom: theme.space.s }}
          />
        </ScrollView>
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            position: 'absolute',
            bottom: 0,
            height: 70,
            borderTopWidth: 1,
            alignItems: 'center',
            borderColor: theme.colors.secondary,
            backgroundColor: theme.colors.background,
          }}>
          <RoundButton
            saveButton
            style={{
              width: 150,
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
              width: 150,
              padding: theme.space.s,
              marginHorizontal: theme.space.s,
              marginVertical: theme.space.xxs,
            }}
            title={translate(messages.Cancel.scope, messages.Cancel.options)}
            onPress={() => navigation.goBack()}
          />
        </View>
      </>
      {/* 
      <RoundButton
        style={{
          padding: theme.space.s,
          marginBottom: theme.space.s + theme.insets.bottom,
          backgroundColor: theme.colors.primary,
        }}
        saveButton
        title={translate(messages.save.scope, messages.save.options)}
        onPress={handleSubmit(onSubmit)}
      /> */}
    </View>
  );
}
