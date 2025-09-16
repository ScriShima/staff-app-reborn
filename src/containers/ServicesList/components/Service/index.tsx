import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import Separator from 'components/Separator';

const ServiceComponent: React.FC<IServiceComponentProps> = ({
  title,
  duration,
  price,
  onServiceSelected,
  fromServices,
}) => {
  const styles = makeStyles();
  const currency = useSelector(selectCurrency);

  return (
    <>
      {console.log(fromServices, 'FROM SERVICES')}
      <TouchableOpacity
        disabled={fromServices}
        onPress={onServiceSelected}
        style={styles.container}>
        <View style={styles.detailsContainer}>
          <CustomText>{title}</CustomText>
          {!!duration && (
            <CustomText style={{ color: 'grey' }}>{duration}</CustomText>
          )}
        </View>
        <View style={{ justifyContent: 'center' }}>
          <CustomText>
            {currency?.prefix}
            {price}
            {currency?.suffix}
          </CustomText>
        </View>
        {!fromServices && (
          <View style={{ justifyContent: 'center' }}>
            <IconComponent
              iconSet="MaterialCommunityIcons"
              name="chevron-right"
              size={25}
            />
          </View>
        )}
      </TouchableOpacity>
      <Separator />
    </>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    padding: theme.space.s,
    paddingLeft: theme.space.xl,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
}));

export interface IServiceComponentProps {
  title: string;
  duration?: string;
  price: number;
  fromServices?: boolean;
  onServiceSelected: (service: any) => void;
}
export default ServiceComponent;
