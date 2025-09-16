import { View, Text, TouchableOpacity } from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/staff/Appointment/messages';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { selectServices } from 'containers/CurrentBooking/slice/selectors';
import { IBookingService } from 'containers/currentBooking/slice/types';
import CustomText from 'components/CustomText';
import { deleteSelectedServiceAction } from 'containers/CurrentBooking/slice/actions';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import IconComponent from 'components/IconComponent/IconComponent';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { getServicesAction } from 'containers/ServicesList/slice/actions';

const ServiceChargePicker: React.FC<
  IServiceChargePickerComponentProps
> = ({}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();

  const currency = useSelector(selectCurrency);
  const services = useSelector(selectServices);
  const navigation = useNavigation();

  const navigateToServices = () => {
    navigation.navigate(SCREENS.SERVICES_LIST, {});
  };

  return (
    <View>
      <FormattedMessage
        options={messages.services.options}
        scope={messages.services.scope}
        style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
      />
      {services.length !== 0 && (
        <>
          {services.map((service: IBookingService, index: number) => {
            return (
              <View
                key={`${service.id}-${index}`}
                style={{
                  paddingHorizontal: theme.space.m,
                  paddingVertical: theme.space.xxs,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <CustomText
                  style={{
                    flex: 1,
                  }}>{`${service.category_title} | ${service.service_title}`}</CustomText>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <CustomText>{`${currency?.prefix}${parseInt(
                    service.full_price || service.price,
                  )}${currency?.suffix}`}</CustomText>
                  <TouchableOpacity
                    style={{ paddingHorizontal: theme.space.s }}
                    onPress={() => {
                      dispatch(deleteSelectedServiceAction(index));
                    }}>
                    <FontAwesome
                      name={'minus-circle'}
                      size={25}
                      style={{ color: 'red' }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </>
      )}
      <TouchableOpacity
        onPress={navigateToServices}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomColor: 'grey',
          borderBottomWidth: 1,
          padding: 10,
        }}>
        <>
          {services.length === 0 ? (
            <FormattedMessage
              options={messages.addAService.options}
              scope={messages.addAService.scope}
              style={{}}
            />
          ) : (
            <FormattedMessage
              options={messages.addAnotherService.options}
              scope={messages.addAnotherService.scope}
              style={{}}
            />
          )}
          <AntDesign size={25} color={'black'} name={'pluscircleo'}></AntDesign>
        </>
      </TouchableOpacity>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({}));

export default ServiceChargePicker;
export interface IServiceChargePickerComponentProps {
  client?: any;
}
