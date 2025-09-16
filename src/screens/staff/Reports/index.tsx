import React from 'react';

import { FlatList, TouchableOpacity, View } from 'react-native';
import REPORTS from './Reports';
import { translate } from 'i18n';
import messages from './messages';
import { FormattedMessage } from 'components/FormattedMessage';
import { useNavigation } from '@react-navigation/native';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';
import { SCREENS } from 'navigators/constants';
import CustomText from 'components/CustomText';

export default function Reports() {
  const navigation = useNavigation();
  const theme = useTheme();
  return (
    <View style={{ paddingHorizontal: theme.space.l, flex: 1 }}>
      <FlatList
        data={REPORTS}
        contentContainerStyle={{
          height: '70%',
          justifyContent: 'space-between',
        }}
        keyExtractor={(item, index) => `${index}`}
        ListHeaderComponent={
          <View>
            <CustomText style={{ fontSize: theme.fontSizes.h2.lg }}>
              {translate(messages.Reports.scope, messages.Reports.options)}
            </CustomText>

            <CustomText>
              {translate(
                messages.reportsDesc.scope,
                messages.reportsDesc.options,
              )}
            </CustomText>
          </View>
        }
        renderItem={({ item: { text, id } }) => (
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: theme.space.s,
            }}
            onPress={() => {
              if (id === 1) {
                navigation.navigate(SCREENS.SELECT_CLIENT, {
                  name: translate(text.scope, text.options),
                  category: id,
                });
              } else {
                navigation.navigate(SCREENS.SELECT_DATE, {
                  name: translate(text.scope, text.options),
                  category: id,
                });
              }
            }}>
            <FormattedMessage
              style={{
                fontWeight: 'bold',
                fontSize: theme.fontSizes.large,
              }}
              {...text}
            />

            <IconComponent
              size={30}
              color={theme.colors.textColor}
              name="chevron-right"
              iconSet="MaterialCommunityIcons"
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
