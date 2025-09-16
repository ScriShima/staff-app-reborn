import { ActivityIndicator, Text, View } from 'react-native';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useSelector } from 'react-redux';
import { selectClientForms } from 'containers/CurrentClient/slice/selectors';
import useTheme from 'hooks/useTheme';
const ProductUsed = ({ item, products }) => {
  const styles = makeStyles();
  const forms = useSelector(selectClientForms);
  const findForm = forms.find(
    (form) => form.client_consent_form_id === item.client_consent_form_id,
  );
  const theme = useTheme();
  const calculateOptionCounts = (item) => {
    const optionCounts = [];
    if (item && item.paths) {
      item.paths.forEach((product) => {
        const option = product.id;
        const size = parseFloat(product.size);

        const existingOptionCount = optionCounts.find(
          (count) => count.option === option,
        );

        if (existingOptionCount) {
          existingOptionCount.count += 1;
          existingOptionCount.size += size;
        } else {
          optionCounts.push({ option, count: 1, size });
        }
      });
      return optionCounts;
    }
    if (item && item.products) {
      item.products.forEach((product) => {
        const option = product.product_id;
        const size = parseFloat(product.injections_size);

        optionCounts.push({ option, count: product.injections_count, size });
      });

      return optionCounts;
    }
  };

  const optionCounts = calculateOptionCounts(item);

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row' }}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Used in procedure:</Text>
          {optionCounts &&
            optionCounts.map(({ option, count, size }, index) => {
              const product = products.find((product) => product.id === option);
              const productName = product ? product.name : '';
              const borderColor = product ? product.color : '';
              if (!productName)
                return (
                  <View style={{ alignSelf: 'flex-start' }} key={index}>
                    <ActivityIndicator
                      color={theme.colors.primary}
                      size="small"
                    />
                  </View>
                );
              else
                return (
                  <View style={{ flexDirection: 'row' }}>
                    <View style={[styles.border, { borderColor: borderColor }]}>
                      <Text key={option} style={styles.text}>
                        {productName}
                      </Text>
                    </View>
                    <View style={{ marginVertical: 5 }}>
                      <Text
                        style={
                          styles.textRed
                        }>{` ${count} injection(s) - ${size.toFixed(
                        1,
                      )}ml`}</Text>
                    </View>
                  </View>
                );
            })}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Notes:</Text>
          <Text style={[styles.title, { color: 'black' }]}>{item.notes}</Text>
          <Text style={[styles.title, { color: 'black' }]}>
            {findForm &&
              findForm.name + ' ' + findForm.client_consent_form_signed_on}
          </Text>
        </View>
      </View>
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: theme.space.xs,
  },
  title: {
    fontSize: theme.fontSizes.medium,
    color: 'white',
  },
  text: {
    fontSize: theme.fontSizes.small,
    color: 'white',
    marginLeft: theme.space.xxs,
  },
  textRed: {
    fontSize: theme.fontSizes.small,
    color: 'red',
  },
  border: {
    borderLeftWidth: 10,
    marginVertical: 5,
  },
}));

export default ProductUsed;
