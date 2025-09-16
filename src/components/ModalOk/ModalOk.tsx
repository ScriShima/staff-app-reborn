import React, { useEffect, useRef } from 'react';
import {
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import LottieView from 'lottie-react-native';
import { useDispatch } from 'react-redux';
import { ActionButton } from 'components/ActionButton';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'utils/makeStyleSheet';
import { useNavigation } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import CustomText from 'components/CustomText';

export const ModalOk: React.FC<ModalOkProps> = ({ route }) => {
  const { title, onCancelCallback } = route.params;

  const animationRef = useRef(null);
  const navigation = useNavigation();
  const theme = useTheme();

  function onCancel() {
    if (onCancelCallback) onCancelCallback();
    else {
      navigation.goBack();
      navigation.goBack();
    }
  }

  useEffect(() => {
    animationRef?.current?.play(0, 30);
  }, [animationRef.current]);
  const styles = makeStyles();

  return (
    <Modal
      statusBarTranslucent
      visible
      animationType="fade"
      transparent
      style={[styles.modal]}
      onRequestClose={onCancel}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          backgroundColor: '#00000066',
        }}>
        <TouchableWithoutFeedback onPress={onCancel}>
          <View style={styles.centeredView} />
        </TouchableWithoutFeedback>
        <LottieView
          loop={false}
          ref={animationRef}
          style={{
            position: 'absolute',

            width: 400,
            height: 400,
          }}
          source={require('../../assets/tapBurst.json')}
        />
        <View style={styles.modalView}>
          <View style={[styles.content, styles.contentWithoutIcon]}>
            <CustomText style={styles.bigText}>{title}</CustomText>

            <RoundButton
              saveButton
              textColor={theme.colors.background}
              style={styles.buttonContainer}
              onPress={onCancel}
              title="Understood"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredView: {
    flex: 1,
  },

  modalView: {
    alignSelf: 'center',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,

    marginTop: 12,
    width: '80%',
    borderRadius: theme.space.s,
  },

  content: {
    paddingHorizontal: 10,
    paddingBottom: 8,
    flexGrow: 1,
    flexShrink: 1,
    borderRadius: 22,
    margin: theme.space.s,

    height: '100%',
  },
  contentWithoutIcon: {
    paddingTop: 8,
  },

  bigText: {
    fontSize: theme.fontSizes.medium,
    textAlign: 'center',
    fontWeight: '600',
    color: theme.colors.textColor,
  },
  buttonText: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.background,
  },

  buttonContainer: {
    marginTop: 16,
    backgroundColor: theme.colors.primary,
  },
}));

export interface ModalOkProps {
  route: {
    params: {
      title: string;
      onCancelCallback: () => void;
    };
  };
}
