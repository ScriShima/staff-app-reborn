import React from 'react';
import {
  Container, Icon, Text, ListItem, Body, Right,
} from 'native-base';
import { FlatList } from 'react-native';
import { NavigationService } from '@clinic/services';
import { Header } from '@clinic/components';
import Styles from './Styles';

const OPTIONS = [translate(
  messages.ProductTax.scope,
  messages.ProductTax.options
), translate(
  messages.GeneralTax.scope,
  messages.GeneralTax.options
)]
import { translate } from 'i18n';
import messages from './messages';

export default function Taxes() {
  return (
    <Container>
      <Header title={translate(
        messages.Taxes.scope,
        messages.Taxes.options
      )} />

      <FlatList
        data={OPTIONS}
        keyExtractor={item => item}
        ListHeaderComponent={(
          <ListItem first header>
            <Body>
              <Text style={Styles.section}>{translate(
                messages.TaxRates.scope,
                messages.TaxRates.options
              )}</Text>

              <Text note>
                {translate(
                  messages.description.scope,
                  messages.description.options
                )}
              </Text>
            </Body>
          </ListItem>
        )}

        renderItem={({ item }) => (
          <ListItem
            onPress={
              () => {
                if (item === 'Product Tax Rates') {
                  NavigationService.navigate('TaxesAPI')
                } else if (item === 'General Tax Rates') {
                  NavigationService.navigate('TaxesStatic')
                }
              }
            }
          >
            <Body>
              <Text style={Styles.itemTitle}>{item}</Text>
            </Body>

            <Right>
              <Icon name="chevron-right" type="MaterialCommunityIcons" />
            </Right>
          </ListItem>
        )}
      />
    </Container>
  );
}
