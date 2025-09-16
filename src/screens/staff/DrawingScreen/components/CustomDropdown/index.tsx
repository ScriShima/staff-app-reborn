import { Dimensions, Text, View } from 'react-native';
import React from 'react';
import SelectDropdown from 'react-native-select-dropdown';
import Icon from 'react-native-vector-icons/Feather';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const { height } = Dimensions.get('window');

const CustomDropdown: React.FC<ICustomDropdownProps> = ({
  selectDropdownRef,
  products,
  handleDropdownChange,
  selectedProduct,
  selectedNumber,
  paths,
  disabledEdit,
}) => {
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <View style={{ width: '30%' }}>
      <SelectDropdown
        disabled={disabledEdit}
        ref={selectDropdownRef}
        data={products}
        onSelect={handleDropdownChange}
        defaultButtonText={'Select a Product'}
        buttonTextAfterSelection={(selectedItem) => selectedItem.name}
        renderCustomizedRowChild={(item) => (
          <View style={{ marginHorizontal: theme.space.s }}>
            <Text style={styles.selectOption}>{item.name}</Text>
            <Text style={styles.selectType}>{item.type}</Text>
          </View>
        )}
        dropdownStyle={{ height: height * 0.8 }}
        selectedRowTextStyle={{ fontWeight: 'bold' }}
        rowTextStyle={{ color: '#ff160c' }}
        renderCustomizedButtonChild={() => {
          const product = products.find(
            (product) =>
              product.id === selectedProduct.rejuvenation_product_id ||
              selectedProduct.id,
          );

          return (
            <View style={styles.selectContainer}>
              <Icon name="list" color={theme.colors.primary} size={25} />
              <Text style={styles.selectText}>
                {product ? 'Selection: ' + product.name : 'Select a Product'}
                {selectedNumber !== null
                  ? paths[selectedNumber]?.size + ' -ml'
                  : ''}
              </Text>
            </View>
          );
        }}
        search
        searchPlaceHolder={'Search..'}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  selectContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
  },
  selectText: {
    fontSize: theme.fontSizes.medium,
    marginLeft: theme.space.s,
    color: '#ff160c',
  },
  selectOption: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.textColor,
  },
  selectType: {
    fontSize: theme.fontSizes.small,
    color: '#ff160c',
  },
  searchInputRightIcon: {
    marginTop: 10, // Adjust the margin as needed
    alignItems: 'center',
  },
}));

export interface ICustomDropdownProps {
  paths: any;
  selectedNumber: number | null;
  selectedProduct: any;
  selectDropdownRef: any;
  products: any;
  handleDropdownChange: (value: any) => void;
  productsUsed: any;
  disabledEdit: boolean;
}
export default CustomDropdown;
