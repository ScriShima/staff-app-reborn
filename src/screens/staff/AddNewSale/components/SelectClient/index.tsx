import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { translate } from 'i18n';
import messages from '../../messages';
import { useNavigation } from '@react-navigation/native';
import IconComponent from 'components/IconComponent/IconComponent';
import Avatar from 'components/Avatar';
import useTheme from 'hooks/useTheme';

export const SelectClient = ({
  passedClient,
  onSetClient,
}: {
  passedClient: any;
  onSetClient: (client: any) => void;
}) => {
  const navigation = useNavigation();
  const theme = useTheme();
  return (
    <>
      {passedClient?.client_id ? (
        <View
          avatar
          onPress={() =>
            navigation.navigate('PublicBookingAppointmentEditSelectClient')
          }
          style={{
            width: '95%',
            alignSelf: 'center',
          }}>
          <View style={{ alignSelf: 'flex-start' }}>
            <Avatar
              uri={passedClient?.clientAvatar}
              title={`${
                passedClient?.clientName ? passedClient?.clientName[0] : ''
              }${
                passedClient?.clientSurname
                  ? passedClient?.clientSurname[0]
                  : ''
              }`}
              style={{ width: 50, height: 50 }}
            />
          </View>
          <View>
            <Text
              style={{
                fontSize: 18,
                marginBottom: 5,
              }}>{`${passedClient?.clientName} ${passedClient?.clientSurname}`}</Text>
            <Text style={{ color: 'gray' }}>{`${
              passedClient?.clientEmail
                ? passedClient?.clientEmail
                : 'No email found'
            }`}</Text>
          </View>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <IconComponent
              size={14}
              name="arrow-forward-ios"
              iconSet="MaterialIcons"
              style={styles.arrowNext}
            />
          </View>
        </View>
      ) : (
        <View
          style={{
            marginLeft: theme.space.s,
          }}
          avatar
          onPress={() =>
            navigation.navigate('PublicBookingAppointmentEditSelectClient')
          }>
          <View>
            <Text style={{ color: 'deepskyblue', fontSize: 18 }}>
              {translate(
                messages.selectClient.scope,
                messages.selectClient.options,
              )}
            </Text>
          </View>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <IconComponent
              size={18}
              name="pluscircleo"
              iconSet="AntDesign"
              color="deepskyblue"
            />
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  IconComponentAndDataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  IconComponent: {
    color: 'gray',
    fontSize: 20,
  },
  azureFont: {
    color: '#3222AE',
  },
  leftSpacing: {
    marginLeft: 20,
  },
  arrowRowNext: {
    color: 'gray',
    marginLeft: 'auto',
    paddingView: 20,
    fontSize: 18,
  },
  clientImage: {
    width: 40,
    height: 40,
    marginLeft: 20,
  },
  arrowNext: {
    fontSize: 14,
    color: 'black',
  },
});

export default SelectClient;
