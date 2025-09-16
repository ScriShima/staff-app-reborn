import React, { useEffect, useState } from 'react';
import { View, TextInput, FlatList, RefreshControl, Share } from 'react-native';
import {
  Container,
  Icon,
  ListItem,
  Left,
  Body,
  Right,
  Text,
  Button,
  Toast,
  Item,
  Input,
} from 'native-base';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dimensions } from 'react-native';
const windowHeight = Dimensions.get('window').height;
import { MobileAPI, NavigationService, StorageService } from '@clinic/services';
import { Header, Avatar } from '@clinic/components';

import styles from './styles';
import { translate } from 'i18n';
import { FormattedMessage } from 'Components/FormattedMessage';
import messages from './messages';
import useTheme from 'hooks/useTheme';

export default function RejuvenationList() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [allClients, setAllClients] = useState([]);
  const [showedClients, setShowedClients] = useState([]);
  const [token, setToken] = useState();
  const theme = useTheme();

  useEffect(() => {
    async function getAllClients() {
      try {
        const { data } = await MobileAPI.getInstance().runAction('get_clients');

        setAllClients(data);
        setShowedClients(data);
      } catch (e) {
        console.error(`Staff > Contacts > List: runAction(get_clients): ${e}`);
      }
    }

    async function getToken() {
      try {
        setToken(await AsyncStorage.getItem('@token'));
      } catch (e) {
        console.error(`Staff > Contacts > List: AsyncStorage(@token): ${e}`);
      }
    }

    async function getData() {
      await Promise.all([getAllClients(), getToken()]);

      setIsRefreshing(false);
    }

    getData();
  }, [isRefreshing]);

  const phoneInclude = (phone, str) => {
    const onlyDigitStr = str.replace(/\D/g, '');
    const onlyDigitPhone = phone.replace(/\D/g, '');
    if (onlyDigitStr === '') {
      return false;
    }

    return onlyDigitPhone.includes(onlyDigitStr);
  };

  const filterClients = (text) => {
    if (text === '') {
      setShowedClients(allClients);
      return;
    }

    const formattedText = text.toLowerCase(); // Just for easy matching

    const textWithNoSpace = formattedText.replace(' ', '');

    let filteredClients = allClients.filter(
      (c) =>
        c.name?.toLowerCase().startsWith(textWithNoSpace) ||
        c.surname?.toLowerCase().startsWith(textWithNoSpace) ||
        (!!c.phone && phoneInclude(c.phone, textWithNoSpace)),
    );

    const nameAndSurnameSearch = text.split(' ');

    if (nameAndSurnameSearch.length > 1 && nameAndSurnameSearch[1].length > 0) {
      filteredClients = allClients.filter(
        (c) =>
          c.name?.toLowerCase().startsWith(nameAndSurnameSearch[0]) &&
          c?.surname.toLowerCase().startsWith(nameAndSurnameSearch[1]),
      );
    }
    setShowedClients(filteredClients);
  };

  const handlePress = async (clientId) => {
    try {
      const ownId = await AsyncStorage.getItem('@id');
      const salon_id = await AsyncStorage.getItem('@salon_id');

      const { data: redirectUrl } = await MobileAPI.getInstance().runAction(
        'auth_redirect_url',
        {
          client_id: clientId,
          staff_id: ownId,
          salon_id: salon_id,
        },
      );

      let link = redirectUrl.substring(0, redirectUrl.indexOf('staff'));
      link = link + 'rejuvenation/client_procedures/' + clientId;

      const handleSuccess = () => {
        NavigationService.back();

        Toast.show({
          text: translate(
            messages.formSigned.scope,
            messages.formSigned.options,
          ),
          style: {
            height: windowHeight * 0.1,
            marginBottom: windowHeight * 0.8,
          },
          buttonStyle: { alignSelf: 'center' },
          type: 'success',
          duration: 3000,
          buttonText: 'OK',
        });
      };

      NavigationService.navigate('RejuvenationWebView', {
        uri: link,
        onSuccess: handleSuccess,
      });
    } catch (e) {
      console.error('rejuv error', e.response);
    }
  };

  return (
    <Container>
      <Header title={translate(messages.title.scope, messages.title.options)} />

      <Item regular style={styles.input}>
        <Icon name="search" type="Feather" style={{ fontSize: 18 }} />
        <Input
          onChangeText={(text) => filterClients(text)}
          placeholderTextColor={theme.colors.contrast}
          placeholder={translate(
            messages.search.scope,
            messages.search.options,
          )}
        />
      </Item>

      <FlatList
        data={showedClients}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => setIsRefreshing(true)}
          />
        }
        renderItem={({ item: client, index }) => {
          const {
            id,
            avatar,
            name = '',
            surname = '',
            phone,
            category_id,
          } = client;

          if (category_id === '-1') {
            return;
          }

          return (
            <ListItem
              thumbnail
              key={id}
              first={index === 0}
              last={index === showedClients.length - 1}
              // onPress={() => handlePress(id)}
            >
              <Left>
                <Avatar
                  // FIXED THE CACHED IMAGES
                  uri={
                    `https://server3.clinicsoftware.com/mobile_api_storage/getClientImage/${id}/${token}` +
                    `?refresh_token=` +
                    new Date().getDate() +
                    new Date().getMonth() +
                    new Date().getFullYear() +
                    new Date().getHours()
                  }
                  title={`${name ? name[0] : ''}${surname ? surname[0] : ''}`}
                />
              </Left>

              <Body>
                <Text>{`${name} ${surname}`}</Text>
                <Text note>{phone}</Text>
              </Body>

              <Right>
                <Button
                  bordered
                  style={styles.signButton}
                  onPress={() => handlePress(id)}>
                  <Text style={styles.signButtonText}>Procedures</Text>
                </Button>
              </Right>
            </ListItem>
          );
        }}
      />
    </Container>
  );
}
