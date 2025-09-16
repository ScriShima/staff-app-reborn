import React from 'react';
import { SectionList, Share } from 'react-native';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

import Styles from './Styles';
import SETUP from './Setup';
import { translate } from 'i18n';
import messages from './messages';
import useTheme from 'hooks/useTheme';
import { FormattedMessage } from 'components/FormattedMessage';
import { useNavigation } from '@react-navigation/native';
import IconComponent from 'components/IconComponent/IconComponent';

const styles = StyleSheet.create({
  sectionHeader: {
    paddingHorizontal: 24,
    paddingBottom: 8,
    paddingTop: 24,
  },
  sectionHeaderText: {
    fontWeight: '200',
    fontSize: 20,
  },
  listItemBody: {
    flex: 4,
  },
  listItemTitle: {
    fontSize: 19,
  },
  listItemDescription: {
    fontSize: 15,
  },
});

export default function Setup() {
  const theme = useTheme();
  const navigation = useNavigation();

  const handleShare = async () => {
    try {
      await Share.share({
        title: translate(messages.Share.scope, messages.Share.options),
        message: `${translate(
          messages.ShareLink.scope,
          messages.ShareLink.options,
        )} \nhttps://clinicsoftware.com/ref/5d92219ac5d886f38b4`,
        // url: referralLink, // IOS only
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SectionList
        sections={SETUP}
        keyExtractor={({ title }) => title.options.defaultValue}
        renderSectionHeader={({ section: { title } }) => (
          <View
            style={[
              styles.sectionHeader,
              { backgroundColor: theme.colors.background },
            ]}>
            <FormattedMessage
              style={[
                styles.sectionHeaderText,
                { color: theme.colors.textColor },
              ]}
              {...title}
            />
          </View>
        )}
        renderItem={({
          item: { route, title, description },
          index,
          section,
        }) => (
          <TouchableOpacity
            onPress={() => {
              if (route === 'Share') {
                handleShare();
              } else {
                navigation.navigate(route);
              }
            }}
            style={{
              backgroundColor: theme.colors.background,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <View style={styles.listItemBody}>
              {description === '' && <View style={{ height: 10 }} />}
              <FormattedMessage style={styles.listItemTitle} {...title} />
              {description === '' ? (
                <View style={{ height: 10 }} />
              ) : (
                <FormattedMessage
                  note
                  style={styles.listItemDescription}
                  {...description}
                />
              )}
            </View>
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              <IconComponent
                size={20}
                name="chevron-right"
                iconSet="MaterialCommunityIcons"
              />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
