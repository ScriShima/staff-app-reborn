import React from 'react';
import {
  View,
  StyleSheet,
  DeviceEventEmitter,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import SelectClient from './components/SelectClient';
import AddedProductsList from '../../../containers/AddedProductsList';
import { createStructuredSelector } from 'reselect';
import {
  makeSelectCardProducts,
  makeSelectTotalPrice,
  makeSelectTotalTax,
} from '../../../containers/AddedProductsList/selectors';
import { useDispatch, useSelector } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import EmptyItemsList from './SelectItem/components/EmptyItemsList';
import ItemsList from './SelectItem/components/ItemsList';
import {
  addProductAction,
  cleanUpAction,
  deleteProductAction,
} from '../../../containers/AddedProductsList/actions';
import { fillSalePayloadAction } from './redux/actions';

import { translate } from 'i18n';
import messages from './messages';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useAddNewSaleSlice from './redux';
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { makeSelectPayload } from './redux/selectors';
import { RoundButton } from 'components/RoundButton';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { SCREENS } from 'navigators/constants';
import { FormattedMessage } from 'components/FormattedMessage';
import IconComponent from 'components/IconComponent/IconComponent';
import ContactListPickerContainer from 'containers/ContactsList/ContactPicker';
import { IBookingClient } from 'containers/currentBooking/slice/types';
import CustomText from 'components/CustomText';
import ServicePicker from '../Appointment/components/ServicePicker';
import CoursePickerComponent from '../Appointment/components/CoursesPicker';
import ServiceChargePicker from './components/ServicesChargePicker';
import ProductsChargePicker from './components/ProductsChargePicker';
import CoursesChargePicker from './components/CoursesChargePicker';
import { getCurrencyAction } from 'containers/CurrencyHelper/slice/actions';
import useServicesListSlice from 'containers/ServicesList/slice';
import { getServicesAction } from 'containers/ServicesList/slice/actions';
import { getProductCategoriesAction } from 'containers/ProductsList/slice/actions';
import useProductsListSlice from 'containers/ProductsList/slice';
import {
  clearCourseAction,
  getCoursesListActions,
} from 'containers/CoursesList/slice/actions';
import useCoursesListSlice from 'containers/CoursesList/slice';
import {
  clearProductCategoriesAction,
  clearServicesAction,
} from 'containers/CurrentBooking/slice/actions';
import {
  selectProducts,
  selectServices,
} from 'containers/CurrentBooking/slice/selectors';
import { selectCourseCategory } from 'containers/CoursesList/slice/selectors';

// const stateSelector = createStructuredSelector({
//   cardProducts: makeSelectCardProducts,
//   totalPrice: makeSelectTotalPrice,
//   totalTax: makeSelectTotalTax,
//   checkoutPayload: makeSelectPayload,
// });

export const AddNewSale = ({
  route,
}: {
  route: {
    key: string;
    name: string;
    params: {
      passedClient: any;
      fromCharge?: boolean;
      transmittedClient?: any;
    };
  };
}) => {
  useAddNewSaleSlice();
  useServicesListSlice();
  useProductsListSlice();
  useCoursesListSlice();
  AddedProductsList();
  const { passedClient, fromCharge, transmittedClient } = route.params || {};
  const dispatch = useDispatch();
  const theme = useTheme();
  const navigation = useNavigation();
  const courses = useSelector(selectCourseCategory);
  const services = useSelector(selectServices);
  const products = useSelector(selectProducts);
  const currency = useSelector(selectCurrency);
  const [isCharge, setIsCharge] = useState(false);
  // const { cardProducts, totalPrice, totalTax } = useSelector(stateSelector);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalTax, setTotalTax] = useState(0);

  const [selectedClient, setSelectedClient] = useState<
    IBookingClient | undefined
  >(transmittedClient);

  let servicesPrice = 0;
  passedClient?.servicesList?.map(
    (service) => (servicesPrice += service?.price),
  );

  useEffect(() => {
    if (
      selectedClient &&
      (services.length > 0 || products.length > 0 || courses.length > 0)
    ) {
      setIsCharge(true);
    } else {
      setIsCharge(false);
    }

    const servicesPrice = services.reduce((accumulator, service) => {
      const priceAsNumber = parseFloat(service.full_price || service.price);
      return accumulator + priceAsNumber;
    }, 0);
    const productsPrice = products.reduce((accumulator, product) => {
      const priceAsNumber = parseFloat(product.price);
      return accumulator + priceAsNumber;
    }, 0);

    const coursesPrice = courses.reduce((accumulator, course) => {
      const priceAsNumber = parseFloat(course.price);
      return accumulator + priceAsNumber;
    }, 0);

    const servicesTax = services.reduce((accumulator, service) => {
      const difference =
        service.full_price !== null
          ? parseFloat(service.full_price) - parseFloat(service.buy_price)
          : 0;
      return accumulator + difference;
    }, 0);

    const productsTax = products.reduce((accumulator, product) => {
      const difference =
        product.full_price !== null
          ? parseFloat(product.price) - parseFloat(product.buy_price)
          : 0;
      return accumulator + difference;
    }, 0);

    setTotalPrice(servicesPrice + productsPrice + coursesPrice);
    setTotalTax(servicesTax + productsTax);
  }, [selectedClient, courses, products, services]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('state', (e) => {
      const currentRoute = e.data.state.routes[e.data.state.index];
      if (currentRoute.name !== 'CHARGE') {
        dispatch(clearProductCategoriesAction());
        dispatch(clearServicesAction());
        dispatch(clearCourseAction());
        setSelectedClient(undefined);
        dispatch(cleanUpAction());
      }
    });

    return () => {
      unsubscribe();
    };
  }, [navigation]);

  useEffect(() => {
    dispatch(getCurrencyAction());
    dispatch(getProductCategoriesAction());
    dispatch(getServicesAction({}));
    dispatch(getCoursesListActions());
  }, []);

  useEffect(() => {
    if (!!selectedClient) {
      addClient();
    }
  }, [selectedClient]);

  const addClient = () => {
    dispatch(
      fillSalePayloadAction({ client: { clientId: selectedClient?.id } }),
    );
  };

  const navigateToSelectItem = () => {
    // if (route.name === SCREENS.CHARGE || fromCharge) {
    navigation.navigate(SCREENS.CHOOSE_LIST, { selectedClient });
    return;
    // }

    // navigation.navigate(SCREENS.SERVICES_LIST, {
    //   nextScreen: SCREENS.ADD_SALE,
    // });
  };
  const navigateToPayment = () => {
    navigation.navigate(SCREENS.PAYMENT_METHOD, {
      totalPrice: totalPrice,
      totalTax: totalTax,
    });
  };

  return (
    <ScrollView style={{ paddingHorizontal: theme.space.m }}>
      <View style={[styles.sectionContainer, { marginBottom: 10 }]}>
        <ContactListPickerContainer
          selectedClient={selectedClient}
          onClientSelected={({
            id,
            avatar,
            name,
            surname,
            phone,
          }: IBookingClient) => {
            setSelectedClient({
              id,
              avatar,
              name,
              surname,
              phone,
            });
          }}
        />
        <View style={{ marginTop: 20 }}>
          <ServiceChargePicker client={selectedClient} />
        </View>
        <View style={{ marginTop: 20 }}>
          <ProductsChargePicker client={selectedClient} />
        </View>
        <View style={{ marginTop: 20 }}>
          <CoursesChargePicker />
        </View>
      </View>
      <RoundButton
        saveButton
        disabled={!isCharge}
        style={{
          backgroundColor: !isCharge
            ? theme.colors.backgroundDarker
            : theme.colors.primary,
          padding: theme.space.xs,
          marginVertical: theme.space.s,
        }}
        // textColor={!selectedClient ? theme.colors.textColor : '#ffffff'}
        title={`${
          !isCharge
            ? translate(
                messages.pleaseSelectClient.scope,
                messages.pleaseSelectClient.options,
              )
            : translate(messages.charge.scope, messages.charge.options)
        } ${currency?.prefix}${totalPrice.toFixed(2)}${currency?.suffix}`}
        onPress={navigateToPayment}
      />
    </ScrollView>
    // <ScrollView style={{ paddingHorizontal: theme.space.m }}>
    //   <View style={{ paddingTop: 10 }}>
    //     <View style={[styles.sectionContainer, { marginBottom: 10 }]}>
    //       <CustomText style={[styles.title]}>Client</CustomText>
    //     </View>
    //     <ContactListPickerContainer
    //       noHeader
    //       selectedClient={selectedClient}
    //       onClientSelected={({
    //         id,
    //         avatar,
    //         name,
    //         surname,
    //         phone,
    //       }: IBookingClient) => {
    //         setSelectedClient({
    //           id,
    //           avatar,
    //           name,
    //           surname,
    //           phone,
    //         });
    //       }}
    //     />
    //     {!(cardProducts || []).length ? (
    //       <RoundButton
    //         saveButton
    //         style={{ paddingVertical: theme.space.xs }}
    //         title={translate(messages.add.scope, messages.add.options)}
    //         onPress={navigateToSelectItem}>
    //         {/* <IconComponent
    //           color={theme.colors.background}
    //           style={{ marginBottom: theme.space.xs }}
    //           size={30}
    //           name="pluscircleo"
    //           iconSet="AntDesign"
    //         /> */}
    //       </RoundButton>
    //     ) : (
    //       <>
    //         <ItemsList />
    //         <RoundButton
    //           saveButton
    //           style={{
    //             paddingVertical: theme.space.xs,
    //             marginVertical: theme.space.s,
    //           }}
    //           title={translate(messages.add.scope, messages.add.options)}
    //           onPress={navigateToSelectItem}>
    //           {/* <IconComponent
    //             color={theme.colors.background}
    //             style={{ marginBottom: theme.space.xs }}
    //             size={30}
    //             name="pluscircleo"
    //             iconSet="AntDesign"
    //           /> */}
    //         </RoundButton>

    //         <View style={styles.sectionContainer}>
    //           <CustomText style={styles.title}>
    //             {translate(messages.payments.scope, messages.payments.options)}
    //           </CustomText>
    //         </View>
    //         <View
    //           style={{
    //             flexDirection: 'row',
    //             justifyContent: 'space-between',
    //             marginTop: 20,
    //             paddingHorizontal: 12,
    //           }}>
    //           <CustomText style={styles.subTitle}>
    //             {translate(messages.total.scope, messages.total.options)}
    //           </CustomText>
    //           <CustomText style={{ marginRight: '3%', fontSize: 18 }}>
    //             {currency?.prefix}
    //             {(+totalPrice + +totalTax + +servicesPrice).toFixed(2)}
    //             {currency?.suffix}
    //           </CustomText>
    //         </View>
    //       </>
    //     )}
    //   </View>
    //   <>
    //     <AddedProductsList hideView />
    //   </>
    //   {!!(+totalPrice + +totalTax) && (

    //   )}
    // </ScrollView>
  );
};

const styles = StyleSheet.create({
  separator: {
    height: 1,
    backgroundColor: '#e9e9e9',
    marginHorizontal: 12,
  },
  sectionContainer: { marginTop: 20 },
  title: { fontWeight: 'bold', fontSize: 20 },
  subTitle: { fontSize: 18 },
});

export default AddNewSale;
