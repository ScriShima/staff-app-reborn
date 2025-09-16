import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { translate } from 'i18n';
import messages from './messages';
import useTheme from 'hooks/useTheme';

import { useNavigation } from '@react-navigation/native';
import { request } from 'utils';
import { SCREENS } from 'navigators/constants';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { ActionButton } from 'components/ActionButton';
import Avatar from 'components/Avatar';
import Separator from 'components/Separator';
import CustomText from 'components/CustomText';
import { useDispatch, useSelector } from 'react-redux';
import useClientsListSlice from 'containers/ContactsList/slice';
import useCurrentClientSlice from 'containers/CurrentClient/slice';
import {
  selectClientsList,
  selectLoading,
} from 'containers/ContactsList/slice/selectors';
import {
  getClientsAction,
  getClientsSearchAction,
} from 'containers/ContactsList/slice/actions';
import SearchComponent from 'containers/ContactsList/components/SearchComponent';

export default function RejuvenationList() {
  useClientsListSlice();
  useCurrentClientSlice();
  const dispatch = useDispatch();

  const [keyword, setKeyword] = useState('');

  const [token, setToken] = useState();

  const theme = useTheme();
  const navigation = useNavigation();
  const styles = makeStyles();
  const loading = useSelector(selectLoading);
  const clients = useSelector(selectClientsList);

  useEffect(() => {
    dispatch(getClientsAction({ firstPage: true }));
    async function getToken() {
      try {
        setToken(await AsyncStorage.getItem('@token'));
      } catch (e) {
        console.error(`Staff > Contacts > List: AsyncStorage(@token): ${e}`);
      }
    }
    getToken();
  }, [dispatch]);

  const handlePress = useCallback(async (clientId) => {
    const ownId = await AsyncStorage.getItem('@id');
    const salon_id = await AsyncStorage.getItem('@salon_id');

    const { data: redirectUrl } = await request.runAction('auth_redirect_url', {
      client_id: clientId,
      staff_id: 43,
      salon_id: 1,
    });
    const handleSuccess = () => {
      navigation.goBack();

      Toast.show({
        text1: translate(
          messages.formSigned.scope,
          messages.formSigned.options,
        ),

        type: 'success',
        visibilityTime: 3000,
      });
    };
    // @ts-ignore
    navigation.navigate(SCREENS.STAFF_REJUVENATION_WEBVIEW, {
      uri: redirectUrl.data,
      onSuccess: handleSuccess,
      clientId: clientId,
    });
  }, []);

  const handleSearch = () => {
    if (keyword === '') {
      dispatch(getClientsAction({ firstPage: true }));
    } else {
      dispatch(
        getClientsSearchAction({
          match: keyword,
          firstPage: true,
        }),
      );
    }
  };

  if (loading)
    return (
      <ActivityIndicator
        style={{ marginVertical: theme.space.s }}
        size={'large'}></ActivityIndicator>
    );

  return (
    <View style={{ marginHorizontal: theme.space.xs }}>
      <SearchComponent
        onBlur={handleSearch}
        onChangeText={(text: any) => {
          setKeyword(text);
          if (text === '') {
            dispatch(getClientsAction({ firstPage: true }));
          }
        }}
        value={keyword}
      />

      <FlatList
        initialNumToRender={1}
        data={clients}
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
            return null;
          }

          return (
            <View style={{}}>
              <View style={styles.blockContainer} key={`${index}-${id}`}>
                <View style={{ flexDirection: 'row' }}>
                  <Avatar
                    uri={
                      `https://server3.clinicsoftware.com/mobile_api_storage/getClientImage/${id}/${token}` +
                      `?refresh_token=` +
                      new Date().getDate() +
                      new Date().getMonth() +
                      new Date().getFullYear() +
                      new Date().getHours()
                    }
                    title={`${name ? name[0] : ''}${surname ? surname[0] : ''}`}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 50,
                      resizeMode: 'cover',
                    }}
                  />

                  <View style={styles.nameBlock}>
                    <CustomText
                      numberOfLines={2}>{`${name} ${surname}`}</CustomText>
                    <CustomText numberOfLines={1}>{phone}</CustomText>
                  </View>
                </View>

                <ActionButton
                  title={translate(
                    messages.rejuvenation.scope,
                    messages.rejuvenation.options,
                  )}
                  style={styles.signButton}
                  textStyle={styles.signButtonText}
                  onPress={() => handlePress(id)}></ActionButton>
              </View>
              <View
                style={{
                  width: '100%',
                  marginVertical: theme.space.xs,
                }}>
                <Separator></Separator>
              </View>
            </View>
          );
        }}
        onEndReached={() => {
          if (keyword === '') {
            dispatch(getClientsAction({}));
          }
        }}
      />
    </View>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  input: {
    marginTop: 10,
    borderRadius: 4,
    width: '100%',
    flexDirection: 'row',
    marginBottom: theme.space.xs,
  },

  signButton: {
    borderColor: theme.colors.info,
    borderWidth: 1,
    justifyContent: 'center',
  },

  signButtonText: {
    color: theme.colors.info,
  },

  nameBlock: {
    justifyContent: 'flex-start',
    marginLeft: theme.space.s,
  },
  blockContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    height: 53,
  },
}));
