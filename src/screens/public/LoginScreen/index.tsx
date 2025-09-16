import React, { useEffect } from 'react';
import { Text, View, SafeAreaView, Image, ImageStyle } from 'react-native';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import LoginFormComponent from './components/LoginForm';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './components/LoginForm/messages';
import { IMAGES } from 'assets';
import { FacebookAuth } from '../FacebookAuth';
import { AppleAuth } from '../AppleAuth';
import { GoogleAuth } from '../GoogleAuth';
import appleAuth from '@invertase/react-native-apple-authentication';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';

const LoginScreen: React.FC<ILoginScreenProps> = (props) => {
  const styles = makeStyles();

  const navigation = useNavigation();

  useEffect(() => {
    navigation.navigate(SCREENS.ONBOARDING, {});
  }, []);

  return (
    <SafeAreaView style={styles.screenContainer}>
      <View style={styles.container}>
        <Image source={IMAGES.LOGO} style={styles.logo} />
        <View style={styles.supContainer}>
          <LoginFormComponent />
          <FormattedMessage
            style={{
              fontSize: 16,
              marginTop: '5%',
              alignSelf: 'center',
              color: 'gray',
            }}
            {...messages.orLoginWith}
          />
          <View>
            {appleAuth.isSupported && <AppleAuth />}
            <FacebookAuth />
            <GoogleAuth />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  screenContainer: { flex: 1 },
  container: {
    flex: 1,
    marginHorizontal: theme.space.s,

    backgroundColor: theme.colors.background,
    borderRadius: theme.space.xs,
    ...theme.defaultShadow,
  },
  supContainer: {
    padding: theme.space.s,
  },
  logo: {
    alignSelf: 'center',
    width: '100%',
    height: 120,
    resizeMode: 'contain',
    borderTopLeftRadius: theme.space.xs,
    borderTopRightRadius: theme.space.xs,

    // marginHorizontal: theme.space.m,
  } as ImageStyle,
}));
export interface ILoginScreenProps {}
export default LoginScreen;
