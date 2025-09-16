import { TouchableWithoutFeedback, View, Linking } from 'react-native';
import React from 'react';
import { translate } from 'i18n';
import messages from './messages';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { TouchableOpacity } from 'react-native-gesture-handler';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';
import { RoundButton } from 'components/RoundButton';

const TopUpScreen: React.FC<ITopUpScreenProps> = () => {
  const styles = makeStyles();
  const navigate = useNavigation();
  const theme = useTheme();

  return (
    <View
      style={{
        justifyContent: 'space-between',
        flex: 1,
      }}>
      <View style={{ paddingHorizontal: theme.space.s }}>
        <CustomText style={[styles.boldedText, { marginVertical: 10 }]}>
          {translate(messages.automated.scope, messages.automated.options)}
        </CustomText>
        <View>
          <CustomText style={[styles.text, { marginVertical: 10 }]}>
            {translate(
              messages.viewMessage.scope,
              messages.viewMessage.options,
            )}
            <TouchableWithoutFeedback
              onPress={() => Linking.openURL('https://clinicsoftware.com/')}>
              <CustomText style={styles.learnMore}>
                {translate(messages.learMore.scope, messages.learMore.options)}
              </CustomText>
            </TouchableWithoutFeedback>
          </CustomText>
        </View>
        <View style={styles.container}>
          <CustomText style={styles.text}>
            {translate(
              messages.textRemaining.scope,
              messages.textRemaining.options,
            )}
          </CustomText>
          <View style={{ flexDirection: 'row' }}>
            <CustomText style={{ fontWeight: 'bold', fontSize: 16 }}>
              0
            </CustomText>
            <TouchableWithoutFeedback
              onPress={() =>
                navigate.navigate(SCREENS.TOP_UP_CREDITS as never)
              }>
              <CustomText style={[styles.learnMore, { marginLeft: 10 }]}>
                {translate(messages.topUp.scope, messages.topUp.options)}
              </CustomText>
            </TouchableWithoutFeedback>
          </View>
        </View>
        <View style={styles.enableContainer}>
          <CustomText style={[styles.boldedText]}>
            {translate(messages.ensureText.scope, messages.ensureText.options)}
          </CustomText>
          <CustomText style={[styles.text]}>
            {translate(
              messages.ensureDescription.scope,
              messages.ensureDescription.options,
            )}
          </CustomText>
          <RoundButton
            style={styles.button}
            onPress={() => navigate.navigate(SCREENS.TOP_UP_CREDITS as never)}
            saveButton
            title={translate(
              messages.setUp.scope,
              messages.setUp.options,
            )}></RoundButton>
        </View>
      </View>
      <View
        style={[styles.bottomContainer, { backgroundColor: 'transparent' }]}>
        <RoundButton
          title={translate(
            messages.createCampaign.scope,
            messages.createCampaign.options,
          )}
          saveButton
          onPress={() => navigate.navigate(SCREENS.BLAST as never)}
          style={[
            styles.button,
            {
              marginHorizontal: theme.space.s,
            },
          ]}></RoundButton>
      </View>
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  boldedText: {
    fontWeight: 'bold',
    fontSize: theme.fontSizes.large,
    color: theme.colors.textColor,
  },
  text: {
    color: theme.colors.textColor,
    fontSize: theme.fontSizes.medium,
  },
  learnMore: {
    color: theme.colors.primary,
  },
  container: {
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignSelf: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  bottomContainer: {
    marginTop: 20,
    justifyContent: 'flex-end',
    width: '100%',
    padding: 20,
    borderRadius: 10,
  },

  enableContainer: {
    marginTop: 20,
    justifyContent: 'center',
    width: '100%',
    backgroundColor: theme.colors.background,
    padding: 20,
    borderRadius: 10,
    alignSelf: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    marginTop: theme.space.l,
    paddingVertical: theme.space.s,
  },
}));
export interface ITopUpScreenProps {}

export default TopUpScreen;
