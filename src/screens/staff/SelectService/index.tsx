import React, { useState, useEffect } from 'react';
import {
  View,
  SectionList,
  RefreshControl,
  TouchableOpacity,
  Text,
  TextInput,
} from 'react-native';

import { DeviceEventEmitter } from 'react-native';
import styles from './styles';
import { translate } from 'i18n';
import messages from './messages';
import { request } from 'utils';
import { useNavigation } from '@react-navigation/native';
import IconComponent from 'components/IconComponent/IconComponent';
import { ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import useTheme from 'hooks/useTheme';
import { getServicesAction } from 'containers/ServicesList/slice/actions';
import {
  selectLoading,
  selectServicesList,
} from 'containers/ServicesList/slice/selectors';
import ServiceComponent from 'containers/ServicesList/components/Service';
import ServiceCategoryComponent from 'containers/ServicesList/components/ServiceCategory';
import { selectProducts } from 'containers/CurrentBooking/slice/selectors';
import { makeSelectFormattedProducts } from 'containers/ProductsList/slice/selectors';
import useServicesListSlice from 'containers/ServicesList/slice';
import { SCREENS } from 'navigators/constants';
import { setBlastMessageServiceAction } from 'containers/ContactsList/slice/actions';
import {
  addSelectedProductAction,
  addSelectedServiceAction,
} from 'containers/CurrentBooking/slice/actions';

const LIMIT = 10;

const ServiceList = ({
  route,
}: {
  route: {
    params: {
      nextScreen: string;
      type?: string;
      fromCharge?: boolean;
      selectedClient?: any;
    };
  };
}) => {
  useServicesListSlice();
  const { nextScreen, type, fromCharge, selectedClient } = route.params || {};
  const theme = useTheme();
  const transmittedClient = selectedClient || undefined;
  const dispatch = useDispatch();
  const currency = useSelector(selectCurrency);
  const navigation = useNavigation();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [keywords, setKeywords] = useState('');

  let allServices: any[] = [];

  if (type === 'products')
    allServices = useSelector(makeSelectFormattedProducts);
  else allServices = useSelector(selectServicesList);
  const isLoading = useSelector(selectLoading);

  const getData = async () => {
    dispatch(getServicesAction({}));
  };

  useEffect(() => {
    if (!allServices || allServices.length == 0) {
      getData();
    }
  }, []);

  useEffect(() => {
    if (isRefreshing) getData();
  }, [isRefreshing]);

  function selectService({
    id,
    title,
    duration,
    price,
    service_id,
    open_price_enabled,
    category_title,
  }: {
    id: any;
    title: any;
    duration: any;
    price: any;
    service_id: any;
    open_price_enabled: any;
    category_title: any;
  }) {
    const service = {
      id,
      title: !!category_title ? `${category_title} | ${title}` : title,
      duration,
      price,
      service_id,
      open_price_enabled,
      category_title,
    };

    if (nextScreen === SCREENS.CONTACTS_LIST) {
      dispatch(setBlastMessageServiceAction(service));
      return navigation.navigate(nextScreen, { fromCharge, transmittedClient });
    }

    DeviceEventEmitter.emit('add_service', service);

    setTimeout(() => {
      if (nextScreen)
        navigation.navigate(nextScreen, { fromCharge, transmittedClient });
      else navigation.goBack();
    }, 500);
  }

  function formatDuration(value: string | null) {
    if (value == null || value === '') {
      return '';
    }
    let minutes = parseInt(value);
    if (minutes < 60) {
      return `${minutes} min`;
    }

    let hours = ~~(minutes / 60);
    let remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes} min`;
  }

  const filteredServices =
    keywords === ''
      ? allServices
      : allServices.filter((item) => {
          if (
            item.category_title?.toLowerCase().includes(keywords) ||
            item.section_title?.toLowerCase().includes(keywords) ||
            item.category_title?.toLowerCase().includes(keywords)
          )
            return true;

          return item.data.some(
            (el: { service_title: string; title: string }) => {
              return (
                el.service_title ||
                el.title
                  ?.toLocaleLowerCase()
                  .includes(keywords.toLocaleLowerCase())
              );
            },
          );
        });

  return (
    <>
      <View style={{ flexDirection: 'row', paddingHorizontal: theme.space.s }}>
        <IconComponent name="search" iconSet="Feather" size={18} />
        <TextInput
          style={{ flex: 1 }}
          onChangeText={(text) => setKeywords(text.toLocaleLowerCase())}
          placeholderTextColor={theme.colors.contrast}
          placeholder={translate(
            messages.searchService.scope,
            messages.searchService.options,
          )}
        />
      </View>

      <SectionList
        sections={filteredServices}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item, section: { dataShown, title: sectionTitle } }) => (
          <>
            <ServiceComponent
              title={item.service_title || item.title}
              duration={
                item.duration ? formatDuration(item.duration) : undefined
              }
              price={parseInt(item.price)}
              onServiceSelected={() => {
                type === 'products'
                  ? dispatch(addSelectedProductAction(item))
                  : dispatch(addSelectedServiceAction(item));
                selectService(item);
              }}
            />
          </>
        )}
        SectionSeparatorComponent={() => (
          <View style={{ marginVertical: theme.space.xxs }} />
        )}
        renderSectionHeader={({ section: { title, dataShown } }) => (
          <>
            <ServiceCategoryComponent
              onPress={() => {
                //   dispatch(toggleServicesAction(title));
              }}
              dataShown={dataShown}
              title={title}
            />
          </>
        )}
      />
    </>
  );
};

export default ServiceList;
