import React from 'react';
import { View } from 'react-native';
import { Header } from 'components';
import { palette } from 'Theme';
import { Container, Content, Text } from 'native-base';
import { FlatList } from 'react-native';
import { appLocales } from 'locales';
import isoLangs from './languagesList';
import { TouchableOpacity } from 'react-native';
import { t as translate } from 'i18n';
import messages from './messages';
import { useDispatch, useSelector } from 'react-redux';
import { changeLocaleAction } from 'Providers/LanguageProvider/actions';
import { createSelector } from 'reselect';
import { makeSelectLocale } from 'Providers/LanguageProvider/selectors';
import { DevSettings } from 'react-native';
import { Alert } from 'react-native';
import { WidgetCheckBox } from 'Components/Widgets';

const stateSelector = createSelector(makeSelectLocale(), (locale) => ({
  locale,
}));

export const SetupLanguage = ({}) => {
  const dispatch = useDispatch();
  const { locale } = useSelector(stateSelector);
  return (
    <>
      <Container style={{ backgroundColor: palette.backgroundColor }}>
        <Header
          title={translate(messages.screenTitle.scope, {
            locale,
            ...messages.screenTitle.options,
          })}
        />
        <Content
          contentContainerStyle={{ backgroundColor: palette.paperColor }}>
          <FlatList
            data={appLocales}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    paddingRight: 16,
                    backgroundColor:
                      locale === item ? '#00000010' : palette.backgroundColor,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottomColor: '#22222222',
                    borderBottomWidth: 1,
                  }}
                  onPress={async () => {
                    Alert.alert(
                      'Change Language',
                      'The application will restart to change the language, you want to continue?',
                      [
                        {
                          text: 'Cancel',
                          style: 'cancel',
                        },
                        {
                          text: 'OK',
                          onPress: () => {
                            dispatch(changeLocaleAction(item));
                            setTimeout(() => {
                              DevSettings.reload();
                            }, 300);
                          },
                        },
                      ],
                    );
                  }}>
                  <View>
                    <Text>{isoLangs[item]?.name}</Text>
                    <Text style={{ fontSize: 12 }}>
                      {isoLangs[item]?.nativeName}
                    </Text>
                  </View>
                  <WidgetCheckBox
                    checked={locale === item}
                    name={'unknown'}
                    title={''}
                  />
                </TouchableOpacity>
              );
            }}
          />
        </Content>
      </Container>
    </>
  );
};

export default SetupLanguage;
