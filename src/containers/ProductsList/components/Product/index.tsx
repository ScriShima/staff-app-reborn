import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import React from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';

const Separator = () => (
  <View
    style={{
      height: 0.5,
      backgroundColor: '#00000070',
      marginHorizontal: 20,
    }}></View>
);

const ProductComponent: React.FC<IProductComponentProps> = ({
  title,
  stock,
  price,
  onProductSelected,
  fromInventory,
}) => {
  const styles = makeStyles();
  const currency = useSelector(selectCurrency);
  const theme = useTheme();
  return (
    <>
      <TouchableOpacity
        disabled={fromInventory}
        onPress={onProductSelected}
        style={styles.container}>
        <View style={styles.detailsContainer}>
          <CustomText>{title}</CustomText>
          <CustomText style={{ color: theme.colors.contrast }}>
            {stock} items left
          </CustomText>
        </View>

        <View style={{ justifyContent: 'center' }}>
          <CustomText>
            {currency?.prefix}
            {price}
            {currency?.suffix}
          </CustomText>
        </View>
        {!fromInventory && (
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
    justifyContent: 'space-between',
    backgroundColor: theme.colors.background,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
}));

export interface IProductComponentProps {
  title: string;
  price: number;
  stock: number;
  fromInventory?: boolean;
  onProductSelected: (product: any) => void;
}
export default ProductComponent;
