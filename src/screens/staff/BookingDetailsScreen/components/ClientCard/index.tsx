import { FormattedMessage } from 'components/FormattedMessage';
import React from 'react';

import {
  Text,
  View,
  TouchableOpacity,
  GestureResponderEvent,
  Image,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import messages from '../../messages';
import Avatar from 'components/Avatar';
import useTheme from 'hooks/useTheme';
import IconComponent from 'components/IconComponent/IconComponent';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import email from '../../../RefferalScreen/Email';

const ClientCardComponent: React.FC<IClientCardComponentProps> = ({
  clientAvatar,
  clientName,
  clientSurname,
  clientEmail,
  onPress,
  multipleChoose,
  chosen,
  disabled,
}) => {
  const styles = makeStyles();
  const theme = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.container}
      disabled={disabled}>
      <View style={styles.headerIconContainer}>
        <Avatar
          uri={clientAvatar}
          title={`${clientName ? clientName[0] : ''}${
            clientSurname ? clientSurname[0] : ''
          }`}
          style={styles.avatar}
        />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.nameStyle}>
          {clientName} {clientSurname}
        </Text>
        {clientEmail && clientEmail != 'null' ? (
          <Text style={styles.emailStyle}>{clientEmail}</Text>
        ) : (
          <FormattedMessage
            {...messages.noEmailFound}
            style={styles.emailStyle}
          />
        )}
      </View>
      {!disabled && (
        <View>
          {multipleChoose ? (
            <BouncyCheckbox disabled disableBuiltInState isChecked={chosen} />
          ) : (
            <IconComponent
              name="chevron-right"
              size={25}
              iconSet="MaterialCommunityIcons"
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    padding: theme.space.s,
    backgroundColor: theme.colors.background,
    // ...theme.defaultShadow,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 50,
    resizeMode: 'cover',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: theme.space.s,
  },
  nameStyle: {
    color: theme.colors.text?.primary,
    fontSize: theme.fontSizes.large,
  },
  emailStyle: { color: 'grey' },
  headerIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#bebebe',
    borderRadius: 50,
    width: 50,
    height: 50,
    marginRight: theme.space.s,
  },
}));

export interface IClientCardComponentProps {
  clientName: string;
  clientSurname: string;
  clientEmail: string;
  clientAvatar: string;
  onPress: ((event: GestureResponderEvent) => void) | undefined;
  multipleChoose?: boolean;
  chosen?: boolean;
  disabled?: boolean;
}
export default ClientCardComponent;
