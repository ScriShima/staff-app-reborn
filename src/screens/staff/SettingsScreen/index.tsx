import React, { useState } from 'react';
import { SCREENS } from 'navigators/constants';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import { View } from 'react-native';
import { FormattedMessage, stateSelector } from 'components/FormattedMessage';
import { BottomSheet } from 'components/BottomSheet';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import messages from '../Appointment/messages';
import { LANGUAGES_LIST } from '../Appointment/components/StatusPicker/constants';
import { changeLocaleAction } from 'providers/LanguageProvider/actions';
import { RoundButton } from 'components/RoundButton';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import useLocationSlice from 'containers/Locations/slice';
import { getLocationAction } from 'containers/Locations/slice/actions';
import { SectionList, Share } from 'react-native';
import SETUP from './Setup';
import IconComponent from 'components/IconComponent/IconComponent';
import { translate } from 'i18n';

const SettingsScreen: React.FC<ISettingsScreenProps> = (props) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useTheme();
  useLocationSlice();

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

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getLocationAction({}));
    }, []),
  );

  const { locale } = useSelector(stateSelector);
  const [LanguageListvisibe, setLanguageListVisibe] = useState(false);
  return (
    <>
      <SafeAreaView>
        <View style={{ padding: theme.space.s }}>
          <BottomSheet
            visible={LanguageListvisibe}
            onBackButtonPress={() => {
              setLanguageListVisibe(!LanguageListvisibe);
            }}
            onBackdropPress={() => {
              setLanguageListVisibe(!LanguageListvisibe);
            }}>
            <View
              style={{
                backgroundColor: theme.colors.background,
                paddingTop: theme.space.s,
                paddingBottom: theme.insets.bottom + theme.space.s,
                borderTopLeftRadius: theme.space.s,
                borderTopRightRadius: theme.space.s,
              }}>
              <FormattedMessage
                options={messages.status.options}
                scope={messages.status.scope}
                style={{
                  padding: theme.space.m,
                  fontWeight: 'bold',
                }}
              />
              <ScrollView style={{ marginTop: theme.insets.top }}>
                {LANGUAGES_LIST.map((languageItem) => (
                  <TouchableOpacity
                    key={languageItem.value}
                    style={[{ padding: theme.space.m, flexDirection: 'row' }]}
                    onPress={() => {
                      setLanguageListVisibe(!LanguageListvisibe);
                      dispatch(changeLocaleAction(languageItem.value));
                    }}>
                    <AntDesign
                      name={'check'}
                      style={[]}
                      color={
                        languageItem.value == locale
                          ? theme.colors.textColor
                          : 'transparent'
                      }
                      size={25}
                    />
                    <Text style={{ color: theme.colors.textColor }}>
                      {' '}
                      {languageItem.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </BottomSheet>
        </View>
        {/* <RoundButton
          style={{
            marginHorizontal: theme.space.s,
            paddingVertical: theme.space.xs,
          }}
          saveButton
          onPress={() => {
            navigation.navigate(SCREENS.SALON_WORK_TIME, {});
          }}
          title={translate(
            messages.openHours.scope,
            messages.openHours.options,
          )}></RoundButton> */}
      </SafeAreaView>
      <SectionList
        contentContainerStyle={{ paddingBottom: 200 }}
        sections={SETUP}
        keyExtractor={({ title }) => title.options.defaultValue}
        ListFooterComponent={
          <View style={{ padding: 16 }}>
            <FormattedMessage
              options={messages.status.options}
              scope={messages.status.scope}
              style={{ marginBottom: theme.space.s, fontWeight: 'bold' }}
            />
            <TouchableOpacity
              onPress={() => {
                setLanguageListVisibe(true);
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottomColor: theme.colors.contrast,
                borderBottomWidth: 1,
                padding: 10,
              }}>
              <>
                <Text style={{ color: theme.colors.textColor }}>
                  {LANGUAGES_LIST.find((item) => item.value === locale)?.label}
                </Text>
                <MaterialCommunityIcons
                  name={'chevron-down'}
                  size={25}
                  style={{ color: theme.colors.textColor }}
                />
              </>
            </TouchableOpacity>
          </View>
        }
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
    </>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    paddingHorizontal: 24,
    paddingBottom: 8,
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

export interface ISettingsScreenProps {}
export default SettingsScreen;
