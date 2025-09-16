import {
  View,
  Text,
  GestureResponderEvent,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import Avatar from 'components/Avatar';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from 'screens/staff/BookingDetailsScreen/messages';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import IconComponent from 'components/IconComponent/IconComponent';

const LeadCardComponent: React.FC<ILeadCardComponentPorps> = ({
  leadName,
  leadSurname,
  leadEmail,
  leadPhone,
  leadAvatar,
  onPress,
  multipleChoose,
  chosen,
}) => {
  const styles = makeStyles();
  const theme = useTheme();

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.headerIconContainer}>
        <Avatar
          uri={leadAvatar}
          title={`${leadName ? leadName[0] : ''}${
            leadSurname ? leadSurname[0] : ''
          }`}
          style={styles.avatar}
        />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.nameStyle}>
          {leadName} {leadSurname}
        </Text>
        {leadName && leadEmail != 'null' ? (
          <Text style={styles.emailStyle}>{leadEmail}</Text>
        ) : (
          <FormattedMessage
            {...messages.noEmailFound}
            style={styles.emailStyle}
          />
        )}
      </View>
      {multipleChoose ? (
        <BouncyCheckbox disabled disableBuiltInState isChecked={chosen} />
      ) : (
        <IconComponent
          name="chevron-right"
          size={25}
          iconSet="MaterialCommunityIcons"
        />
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

export interface ILeadCardComponentPorps {
  leadName: string;
  leadSurname: string;
  leadPhone: string;
  leadEmail: string;
  leadAvatar: string;
  onPress: ((event: GestureResponderEvent) => void) | undefined;
  multipleChoose?: boolean;
  chosen?: boolean;
}

export default LeadCardComponent;
