import React /*, { useCallback, useEffect } */ from 'react';
import { View, Text } from 'react-native';
import Slider from '../Slider';

import { SLIDES } from './constants';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Dimensions } from 'react-native';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { useNavigation } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';
import { SCREENS } from 'navigators/constants';

function OnBoarding() {
  const styles = makeStyles();
  const navigation = useNavigation();
  const theme = useTheme();
  return (
    <>
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          style={{
            alignSelf: 'flex-end',
            zIndex: 1,
            padding: theme.space.s,
            borderRadius: 100,
            backgroundColor: theme.colors.background,
            position: 'absolute',
            top: theme.insets.top,
          }}
          onPress={() => navigation.goBack()}>
          <IconComponent
            name="x"
            iconSet="Feather"
            color={theme.colors.textColor}
            size={35}
          />
        </TouchableOpacity>
        <Slider
          slides={SLIDES}
          imageStyles={{
            width: theme.dimensions.width * 0.8,
            height: theme.dimensions.height * 0.55,
            alignSelf: 'center',
          }}
        />

        <View style={styles.buttonContainer}>
          <RoundButton
            saveButton
            title="Sign in"
            style={styles.submit}
            textColor={theme.colors.background}
            onPress={() => navigation.goBack()}></RoundButton>
          <RoundButton
            saveButton
            title="Sign up"
            textColor={theme.colors.background}
            style={styles.submit}
            onPress={() =>
              navigation.navigate(SCREENS.REGISTER, {})
            }></RoundButton>
        </View>
      </View>
    </>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 20,
    position: 'absolute',
    bottom: 80,
    width: '100%',
    height: 60,
  },
  submit: {
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    borderWidth: 0,
    paddingHorizontal: theme.space.s,
    paddingVertical: theme.space.xxs,
  },
  buttonWidth: {
    width: '75%',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  socialIcon: {
    borderRadius: 5,
    paddingHorizontal: 10,
  },
}));

export default OnBoarding;
