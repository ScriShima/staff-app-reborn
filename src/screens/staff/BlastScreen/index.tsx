import { View, TextInput } from 'react-native';
import React, { useState } from 'react';
import { translate } from 'i18n';
import messages from './messages';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import FooterButton from 'components/FooterButton';
import CustomText from 'components/CustomText';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import useTheme from 'hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import useClientsListSlice from 'containers/ContactsList/slice';
import { useDispatch } from 'react-redux';
import { setBlastMessageTextAction } from 'containers/ContactsList/slice/actions';

const BlastScreen: React.FC<IBlastScreenProps> = () => {
  const styles = makeStyles();
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [text, setText] = useState('');
  useClientsListSlice();
  const handleTextChange = (newText: string) => {
    setText(newText);
  };
  return (
    <View>
      <CustomText style={styles.text}>
        {translate(messages.writeMessage.scope, messages.writeMessage.options)}
      </CustomText>

      <TextInput
        style={styles.textInput}
        onChangeText={handleTextChange}
        value={text}
        placeholderTextColor={theme.colors.contrast}
        multiline
        placeholder="Type here"
      />
      <FooterButton
        onPress={() => {
          dispatch(setBlastMessageTextAction(text));

          navigation.navigate(SCREENS.SERVICES_LIST, {
            nextScreen: SCREENS.CONTACTS_LIST,

            fromCharge: true,
          });
          // Toast.show({
          //   text1: 'No api call for that',
          //   type: 'error',
          // });
        }}
        purchase={false}
      />
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  text: {
    color: theme.colors.textColor,
    fontSize: theme.fontSizes.medium,
    margin: 10,
  },
  textInput: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.primary,
    padding: 10,
    marginHorizontal: 15,
    color: theme.colors.textColor,
  },
}));
export interface IBlastScreenProps {}

export default BlastScreen;
