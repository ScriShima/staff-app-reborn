import React, { useCallback, useEffect, useState } from 'react';
import {
  TouchableOpacity,
  Text,
  TextInput,
  View,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import moment from 'moment';
import { Formik } from 'formik';

import styles from './styles';
import validationSchema from './validationSchema';
import { SafeAreaView } from 'react-native';
import { translate } from 'i18n';
import messages from '../messages';
import { useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { request } from 'utils';
import DatePickerComponent from 'screens/staff/Appointment/components/DatePicker';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import FormPicker from 'components/FormPicker';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import ControlledTextInput from 'components/ControlledTextInput';
import { RoundButton } from 'components/RoundButton';
import ConfirmationModal from 'components/ConfirmationModal';
import CustomText from 'components/CustomText';

let lastSalon: string;

export default function InventoryProductAddEdit({
  route,
}: {
  route: {
    params: { id: string; onChange: () => void; item: any; type?: string };
  };
}) {
  const theme = useTheme();
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expiringDate, setExpiringDate] = useState('');
  const [isShowingDatePicker, setIsShowingDatePicker] = useState(false);
  const [locations, setLocations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [taxRates, setTaxRates] = useState([]);
  const [units, setUnits] = useState([]);
  const [stockRooms, setStockRooms] = useState([]);
  const [sendStocks, setSendStocks] = useState([]);

  const { id, onChange, item } = route.params || {};
  const [selectedCategory, setSelectedCategory] = useState();
  const [salonId, setSalonId] = useState();
  const [selectedTax, setSelectedTax] = useState();
  const [selectedUnit, setSelectedUnit] = useState();

  let initialValues = {
    barcode: item?.barcode,
    buy_price: item?.buy_price,
    tax_id: item?.tax_id || selectedTax,
    buy_priceInclTax: 0,
    priceInclTax: 0,
    desc: item?.desc,
    expiring_date: item?.expiring_date,
    lot_number: item?.lot_number,
    max_stock: item?.max_stock,
    price: item?.price,
    products_category_id: item?.products_category_id || selectedCategory,
    salon_id: item?.salon_id || salonId,
    si_unit: item?.si_unit,
    size: item?.size,
    sku: item?.sku,
    stock_notification_threshold: item?.stock_notification_threshold,
    title: item?.title,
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

  useEffect(() => {
    if (categories && categories.length > 0 && selectedCategory === undefined) {
      if (item?.products_category_id) {
        const foundCategory = categories.find(
          (category) => category.value === item?.products_category_id,
        );
        setSelectedCategory(foundCategory?.value);
      } else {
        setSelectedCategory(categories[0].value);
      }
    }
    if (locations && locations.length > 0 && salonId === undefined) {
      if (item?.salon_id) {
        const foundSalon = locations.find(
          (location) => location.value === item?.salon_id,
        );
        setSalonId(foundSalon?.value);
      } else {
        setSalonId(locations[0].value);
      }
    }
    if (taxRates && taxRates.length > 0 && selectedTax === undefined) {
      if (item?.tax_id) {
        const foundTax = taxRates.find((tax) => tax.value == item?.tax_id);
        setSelectedTax(foundTax?.value);
      } else {
        setSelectedTax(taxRates[0].value);
      }
    }
    if (units && units.length > 0 && selectedUnit === undefined) {
      if (item?.si_unit) {
        const foundUnit = units.find((unit) => unit.value === item?.si_unit);
        setSelectedUnit(foundUnit?.value);
      } else {
        setSelectedUnit(units[0].value);
      }
    }
  }, [categories, locations, taxRates, units]);

  const getStockRooms = useCallback(async (locationId) => {
    try {
      const {
        data: { data },
      } = await request.runAction('get_staff_storage_rooms', {
        salon_id: locationId,
        product_id: selectedCategory,
      });
      setSendStocks(
        data.map((item: { id: any; product_stock: any }) => ({
          storage_room_id: item.id,
          stock: item.product_stock,
        })),
      );
      setStockRooms(
        data.map(
          (
            { id, name, salon_name, salon_id, product_stock }: any,
            index: any,
          ) => ({
            id: id || index,
            name,
            salon_name,
            salon_id,
            product_stock,
          }),
        ),
      );
    } catch (err) {
      console.error(
        `StaffMode > Inventory > Products > AddEdit > runAction(get_staff_storage_rooms): ${err}`,
      );
    }

    if (
      item?.expiring_date === undefined ||
      item?.expiring_date === '0000-00-00'
    ) {
      setExpiringDate(moment(new Date()).format('YYYY-MM-DD'));
    } else {
      setExpiringDate(moment(item?.expiring_date).format('YYYY-MM-DD'));
    }
  }, []);

  useEffect(() => {
    async function getLocations() {
      try {
        const {
          data: { data },
        } = await request.runAction('get_locations', {});
        setLocations(
          data.map(({ id, title }: any) => ({ value: id, label: title })),
        );
      } catch (err) {
        console.error(
          `StaffMode > Inventory > Products > AddEdit > runAction(get_locations): ${err}`,
        );
      }
    }

    async function getCategories() {
      try {
        const {
          data: { data },
        } = await request.runAction('get_staff_products_categories', {});
        setCategories(
          data.map(({ id, title }: any) => ({ value: id, label: title })),
        );
      } catch (err) {
        console.error(
          `StaffMode > Inventory > Products > AddEdit > runAction(get_staff_products_categories): ${err}`,
        );
      }
    }

    async function getUnits() {
      try {
        const {
          data: { data },
        } = await request.runAction('get_staff_products_units', {});
        setUnits(
          data.map(({ name }: { name: string }) => ({
            value: name,
            label: name,
          })),
        );
      } catch (err) {
        console.error(
          `StaffMode > Inventory > Products > AddEdit > runAction(get_staff_products_units): ${err}`,
        );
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
          data.map(({ id, name, value }: any) => {
            const rate = Number(parseFloat(value).toFixed(2));
            return {
              label: `${name} (${rate} %)`,
              value: id,
              rate: rate / 100,
            };
          }),
        );
      } catch (err) {
        console.error(
          `StaffMode > Inventory > Products > AddEdit > runAction(get_staff_tax_rates): ${err}`,
        );
      }
    }
    async function getData() {
      await Promise.all([
        getLocations(),
        getCategories(),
        getUnits(),
        getTaxRates(),
      ]);
      console.log(salonId, 'SALON ID');
      await getStockRooms(salonId || 0);
      setIsLoading(false);
    }
    getData().then((_) => {});
  }, []);
  const handlePriceChangeForText = (
    fieldName: string,
    value: string,
    tax: number,
  ) => {
    const formattedValue = parseFloat(value);
    if (Number.isNaN(formattedValue)) {
      setValue(fieldName, '');
      setValue(fieldName + 'InclTax', '');

      return;
    }

    if (fieldName === 'price' || fieldName === 'buy_price') {
      const newPrice = formattedValue + tax * formattedValue;
      setValue(fieldName + 'InclTax', newPrice.toFixed(2));
    } else {
      const newPrice = formattedValue / (1 + tax);

      setValue(fieldName, newPrice.toFixed(2));
    }
  };

  const handlePriceChange = useCallback(
    (fieldName, withTax, tax) => (value: string) => {
      const formattedValue = parseFloat(value);
      if (Number.isNaN(formattedValue)) {
        setValue(fieldName, '');
        setValue(fieldName + 'InclTax', '');
        return;
      }
      if (!withTax) {
        console.log('second if');
        const newPrice = formattedValue + tax * formattedValue;
        setValue(fieldName + 'InclTax', newPrice.toFixed(2));
        setValue(fieldName, value);
      } else {
        console.log('thrid if');
        const newPrice = formattedValue / (1 + tax);
        setValue(fieldName, newPrice.toFixed(2));
        setValue(fieldName + 'InclTax', value);
      }
    },
    [],
  );

  const calculateNewTaxPrice = useCallback((value, rate) => {
    const formattedValue = parseFloat(value);
    const newValue = formattedValue + formattedValue * rate;
    if (Number.isNaN(newValue)) {
      return 0;
    }
    return newValue.toFixed(2);
  }, []);

  const handleCustomDatePress = useCallback(
    () => setIsShowingDatePicker(true),
    [],
  );

  const handleCustomDateSelect = useCallback((selectedDate: Date) => {
    // always hide the picker first or it will show up twice on android
    setIsShowingDatePicker(false);
    setExpiringDate(moment(selectedDate).format('YYYY-MM-DD'));
  }, []);

  const toggleModal = useCallback((value) => () => setIsModalOpen(value), []);

  const handleDelete = useCallback(async () => {
    try {
      const { data: res } = await request.runAction('delete_staff_product', {
        id,
      });
      setIsLoading(true);
      if (res.type === 'success') {
        onChange();
        Toast.show({
          text1: translate(
            messages.succDelete.scope,
            messages.succDelete.options,
          ),
          type: 'success',
          visibilityTime: 3000,
        });
        navigation.goBack();
      } else {
        setIsLoading(false);
        Toast.show({
          text1: res.message,
          type: 'error',
          visibilityTime: 3000,
        });
      }
    } catch (err) {
      console.error(
        `StaffMode > Inventory > Products > AddEdit > runAction(delete_staff_product) ${err}`,
      );
      setIsLoading(false);
      Toast.show({
        text1: translate(
          messages.cantDelete.scope,
          messages.cantDelete.options,
        ),
        type: 'error',
        visibilityTime: 3000,
      });
      navigation.goBack();
    }
  }, [navigation]);

  const test = () => {
    console.log('This is work');
  };

  const onSubmit = async (values: {
    barcode?: any;
    title?: any;
    price?: any;
  }) => {
    console.log('TEST');
    // console.log('test');
    // console.log(values);
    // if (!values. || values.products_category_id === 0) {
    //   Toast.show({
    //     text1: 'Please choose a category',
    //     type: 'error',
    //     visibilityTime: 3000,
    //   });
    //   navigation.goBack();
    //   return;
    // }

    if (!values.barcode) {
      values.barcode = values.title + selectedCategory + values.price;
    }

    try {
      setIsLoading(true);
      const data = {
        ...values,
        products_category_id: selectedCategory,
        salon_id: salonId,
        tax_id: selectedTax,
        si_unit: selectedUnit,
      };
      console.log(data, 'DATA-----------------');
      // Add the stock thing
      Object.assign(data, { stock: sendStocks });
      if (expiringDate) {
        Object.assign(data, { expiring_date: expiringDate });
      }
      const isUpdating = !!id;
      if (isUpdating) {
        Object.assign(data, { id });
      }
      console.log(
        data,
        'DATA_--------------------------------------------------------',
      );
      let { data: res } = await request.runAction(
        isUpdating ? 'update_staff_product' : 'add_staff_product',
        data,
      );
      if (res.type === 'success') {
        onChange();
        Toast.show({
          text1: translate(
            messages.ProductSaved.scope,
            messages.ProductSaved.options,
          ),

          type: 'success',
          visibilityTime: 3000,
        });
        navigation.goBack();
      } else {
        setIsLoading(false);
        Toast.show({
          text1: res.message,
          type: 'error',
          visibilityTime: 3000,
        });
      }
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.error(
        'StaffMode > Inventory > Products > AddEdit > handleSubmit',
        err,
      );
    }
  };

  const handleTaxChange = useCallback(
    (newValue: any) => {
      if (!taxRates) return;
      const newTaxRate = taxRates?.find((tax) => newValue === tax.value).rate;
      setValue(
        'priceInclTax',
        calculateNewTaxPrice(getValues('price'), newTaxRate),
      );
      setValue(
        'buy_priceInclTax',
        calculateNewTaxPrice(getValues('buy_price'), newTaxRate),
      );
      setSelectedTax(newValue);
    },
    [taxRates],
  );

  if (isLoading)
    return (
      <View style={{ padding: theme.space.xs }}>
        <ActivityIndicator size={'large'}></ActivityIndicator>
      </View>
    );

  return (
    <>
      <ScrollView
        style={{ paddingHorizontal: theme.space.s, marginBottom: 70 }}>
        {/* <Header
        title={
          !!id
            ? isDisabled || isLoading
              ? translate(
                  messages.ProductDetails.scope,
                  messages.ProductDetails.options,
                )
              : translate(
                  messages.EditProduct.scope,
                  messages.EditProduct.options,
                )
            : translate(messages.AddProduct.scope, messages.AddProduct.options)
        }
        showNavRight={!!id}
        navRightContent={(theme) => (
          <TouchableOpacity
            onPress={() => setIsDisabled((prevState) => !prevState)}>
            <Text style={theme.navTextSmall}>
              {isDisabled || isLoading
                ? translate(messages.Edit.scope, messages.Edit.options)
                : translate(messages.Cancel.scope, messages.Cancel.options)}
            </Text>
          </TouchableOpacity>
        )}
      /> */}

        <>
          <View
            style={{
              marginVertical: 10,
            }}>
            <>
              <FormPicker
                label={translate(
                  messages.Category.scope,
                  messages.Category.options,
                )}
                selectedValue={selectedCategory}
                onValueChange={async (newValue) => {
                  setSelectedCategory(newValue);
                }}
                data={categories}
              />

              <ControlledTextInput
                showLabel
                name="title"
                label={translate(messages.Title.scope, messages.Title.options)}
                showLabel
                errorMessage={errors.title?.message}
                staticHolder={'title'}
                control={control}
                keyboardType={'default'}
                inputStyle={{
                  backgroundColor: theme.colors.background,
                }}
              />

              <ControlledTextInput
                showLabel
                name="desc"
                label={translate(
                  messages.Description.scope,
                  messages.Description.options,
                )}
                staticHolder={'description'}
                control={control}
                numberOfLines={5}
                multiline
                inputStyle={{
                  height: 100,
                  backgroundColor: theme.colors.background,
                }}
              />
            </>

            <View style={{ height: 10 }} />
            {/* {
            <>
              {stockRooms.map((item, index) => {
                let showSection = false;
                if (lastSalon !== item.salon_name) {
                  showSection = true;
                  lastSalon = item.salon_name;
                }
                return (
                  <>
                    {showSection && (
                      <>
                        {index !== 0 && (
                          <View
                            style={{
                              alignSelf: 'center',
                              width: '90%',
                              marginTop: 15,
                            }}
                          />
                        )}
                        {item.salon_name && (
                          <View
                            style={{
                              paddingLeft: 10,
                              justifyContent: 'center',
                              borderBottomWidth: 1,
                              borderBottomColor: 'grey',
                            }}>
                            <Text
                              style={{
                                fontSize: 24,
                                color: theme.colors.textColor,
                              }}>{`${item.salon_name} stock`}</Text>
                          </View>
                        )}
                      </>
                    )}
                    <View
                      style={{
                        borderRadius: 4,
                        width: '100%',
                      }}>
                      <ControlledTextInput
                        // value={item.product_stock ? item.product_stock : '0'}
                        control={control}
                        showLabel
                        keyboardType="numeric"
                        name={item?.name}
                        label={item?.name}
                        staticHolder={item?.name}
                        defaultValue={item.product_stock}
                        onChangeText={(val) => {
                          let stock = sendStocks.find(
                            (s) => s.storage_room_id === item.id,
                          );
                          if (stock) {
                            stock.stock = val;
                          }
                          let list = sendStocks.filter(
                            (s) => s.storage_room_id !== item.id,
                          );
                          list.push({ stock });
                        }}
                      />
                    </View>
                  </>
                );
              })}
            </>
          } */}

            <ControlledTextInput
              showLabel
              control={control}
              name="price"
              label={translate(
                messages.SellExcl.scope,
                messages.SellExcl.options,
              )}
              errorMessage={errors.price?.message}
              staticHolder={'price'}
              value={getValues('price')}
              onChange={(newValue) => {
                const tax_id = selectedTax;
                handlePriceChangeForText(
                  'price',
                  newValue.nativeEvent.text,
                  taxRates.find(({ value }) => tax_id === value)?.rate || 0.19,
                );
              }}
              style={{
                backgroundColor: theme.colors.background,
              }}
              keyboardType="number-pad"
            />

            <ControlledTextInput
              showLabel
              name="priceInclTax"
              control={control}
              staticHolder={'Price including tax'}
              label={translate(
                messages.SellIncl.scope,
                messages.SellIncl.options,
              )}
              errorMessage={errors?.priceInclTax?.message}
              value={getValues('priceInclTax')}
              onChange={() => {
                const tax_id = selectedTax;

                handlePriceChange(
                  'price',
                  true,
                  taxRates.find(({ value }) => tax_id === value)?.rate || 0,
                );
              }}
              style={{
                backgroundColor: theme.colors.background,
              }}
              keyboardType="number-pad"
            />

            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'Buy price'}
              name="buy_price"
              label={translate(
                messages.BuyExcl.scope,
                messages.BuyExcl.options,
              )}
              value={getValues('buy_price')}
              errorMessage={errors.buy_price?.message}
              onChange={(newValue) => {
                const tax_id = selectedTax;

                handlePriceChangeForText(
                  'buy_price',
                  newValue.nativeEvent.text,
                  taxRates.find(({ value }) => tax_id === value)?.rate || 0.19,
                );
              }}
              style={{
                backgroundColor: theme.colors.background,
              }}
              keyboardType="number-pad"
            />

            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'Buy price including tax'}
              name="buy_priceInclTax"
              label={translate(
                messages.BuyIncl.scope,
                messages.BuyIncl.options,
              )}
              value={getValues('buy_priceInclTax')}
              errorMessage={errors.buy_priceInclTax?.message}
              onChange={() => {
                const tax_id = selectedTax;

                handlePriceChange(
                  'buy_price',
                  true,
                  taxRates.find(({ value }) => tax_id === value)?.rate || 0,
                );
              }}
              style={{
                backgroundColor: theme.colors.background,
              }}
              keyboardType="number-pad"
            />
            <FormPicker
              label={translate(
                messages.Location.scope,
                messages.Location.options,
              )}
              selectedValue={salonId}
              onValueChange={async (newValue) => {
                setSalonId(newValue);

                lastSalon = '';
                // await getStockRooms(newValue);
                // setValue('salon_id', newValue);
              }}
              data={locations}
            />

            <FormPicker
              selectedValue={selectedTax}
              label="Tax"
              data={taxRates}
              onValueChange={handleTaxChange}
              style={{
                backgroundColor: theme.colors.background,
              }}
            />
            <View style={{ height: 10 }} />
            <FormPicker
              selectedValue={selectedUnit}
              onValueChange={async (newValue) => {
                setSelectedUnit(newValue);
              }}
              label={translate(messages.Unit.scope, messages.Unit.options)}
              data={units}
              style={{
                backgroundColor: theme.colors.background,
              }}
            />
            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'Size'}
              name="size"
              label={translate(messages.Size.scope, messages.Size.options)}
              style={{
                backgroundColor: theme.colors.background,
              }}
              keyboardType="number-pad"
            />
            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'SKU'}
              name="sku"
              label={translate(messages.SKU.scope, messages.SKU.options)}
              style={{
                backgroundColor: theme.colors.background,
              }}
              keyboardType="numeric"
            />
            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'Lot number'}
              name="lot_number"
              label={translate(
                messages.LotNumber.scope,
                messages.LotNumber.options,
              )}
              style={{
                backgroundColor: theme.colors.background,
              }}
            />
            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'Barcode'}
              name="barcode"
              label={translate(
                messages.Barcode.scope,
                messages.Barcode.options,
              )}
              style={{
                backgroundColor: theme.colors.background,
              }}
              keyboardType="numeric"
            />
            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'Stock notification threshold'}
              name="stock_notification_threshold"
              label={translate(
                messages.MinimumStock.scope,
                messages.MinimumStock.options,
              )}
              keyboardType="number-pad"
              style={{
                backgroundColor: theme.colors.background,
              }}
            />
            <ControlledTextInput
              showLabel
              control={control}
              staticHolder={'Max stock'}
              name="max_stock"
              errorMessage={errors.max_stock?.message}
              label={translate(
                messages.MaximumStock.scope,
                messages.MaximumStock.options,
              )}
              keyboardType="number-pad"
              style={{
                backgroundColor: theme.colors.background,
              }}
            />
            <View style={{ height: 10 }} />
          </View>
          <CustomText
            style={{
              alignSelf: 'flex-start',
              paddingVertical: theme.space.m,
              fontSize: theme.fontSizes.medium,
              fontWeight: '500',
              marginBottom: -60,
              marginTop: -20,
              color: theme.colors.primary,
            }}>
            Expiring date
          </CustomText>
          <DatePickerComponent
            title=""
            selectedDate={new Date(expiringDate)}
            mode="date"
            onDateSelected={handleCustomDateSelect}
          />
        </>
        <ConfirmationModal
          onDelete={handleDelete}
          text={translate(
            messages.confirmDelete.scope,
            messages.confirmDelete.options,
          )}
          onCancel={toggleModal(false)}
          isModalOpen={isModalOpen}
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
          title={translate(messages.Save.scope, messages.Save.options)}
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
          title={
            !!item
              ? translate(messages.Delete.scope, messages.Delete.options)
              : translate(messages.Cancel.scope, messages.Cancel.options)
          }
          onPress={() => {
            !!item ? setIsModalOpen(true) : navigation.goBack();
          }}
        />
      </View>
    </>
  );
}
