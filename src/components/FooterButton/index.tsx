import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { useNavigation } from '@react-navigation/native';

export const FooterButton: React.FC<IFooterButton> = ({
  purchase,
  onPress,
}) => {
  const styles = makeStyles();
  const navigate = useNavigation();
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          marginBottom: 5,
        }}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigate.goBack()}>
          <FormattedMessage
            style={styles.cancelButtonText}
            {...messages.cancel}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.sendButton} onPress={onPress}>
          <FormattedMessage
            style={styles.sendButtonText}
            {...(purchase ? messages.purchase : messages.send)}
          />
        </TouchableOpacity>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  sendButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.space.s,
    marginTop: theme.space.m,
    width: '45%',
    borderRadius: 5,
  },
  sendButtonText: {
    fontSize: theme.fontSizes.large,
    color: '#ffffff',
    textAlign: 'center',
  },
  cancelButton: {
    padding: theme.space.s,
    marginTop: theme.space.m,
    borderColor: theme.colors.primary,
    borderWidth: 1,
    width: '45%',
    borderRadius: 5,
  },
  cancelButtonText: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.text?.primary,
    textAlign: 'center',
  },
}));
export interface IFooterButton {
  purchase: boolean | undefined;
  onPress: () => void;
}

export default FooterButton;
