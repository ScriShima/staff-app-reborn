import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';

import styles from './styles';
import { translate } from 'i18n';
import messages from './messages';
import { View } from 'react-native';
import IconComponent from 'components/IconComponent/IconComponent';
import { TextInput } from 'react-native';
import Avatar from 'components/Avatar';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { request } from 'utils';
import useTheme from 'hooks/useTheme';
import { SCREENS } from 'navigators/constants';
import CustomText from 'components/CustomText';
import { useDispatch, useSelector } from 'react-redux';
import useClientsListSlice from 'containers/ContactsList/slice';
import { selectClientsList } from 'containers/ContactsList/slice/selectors';
import {
  getClientsAction,
  getClientsSearchAction,
} from 'containers/ContactsList/slice/actions';

// const LIMIT = 10;

// async function getNextPage(offset: number, keywords: string) {
//   if (offset < 0) {
//     throw new Error(translate(messages.error.scope, messages.error.options));
//   }

//   const {
//     data: { data },
//   } = await request.runAction('get_clients', {
//     from: offset,
//     to: LIMIT,
//     keywords,
//   });

//   return data;
// }

export default function Wallet() {
  useClientsListSlice();
  const navigation = useNavigation();
  const theme = useTheme();

  const [keywords, setKeywords] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isReloading, setIsReloading] = useState(false);
  const [hasLoadedLast, setHasLoadedLast] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const dispatch = useDispatch();
  const clients = useSelector(selectClientsList);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getClientsAction({ firstPage: true }));
    }, []),
  );

  const handleSearch = () => {
    if (keywords === '') {
      dispatch(getClientsAction({ firstPage: true }));
    } else {
      dispatch(
        getClientsSearchAction({
          match: keywords,
          firstPage: true,
        }),
      );
    }
  };

  // useEffect(() => {
  //   async function getAllClients() {
  //     try {
  //       const data = await getNextPage(0, keywords);

  //       if (data?.length < LIMIT) {
  //         setHasLoadedLast(true);
  //       } else {
  //         setHasLoadedLast(false);
  //       }

  //       setClients(data);
  //     } catch (e) {
  //       console.error(
  //         `[Staff > Contacts > List]: runAction(get_clients): ${e}`,
  //       );
  //     }
  //   }

  //   async function getData() {
  //     await Promise.all([getAllClients()]);

  //     setIsRefreshing(false);
  //     setIsLoading(false);
  //     setIsReloading(false);
  //   }

  //   if (isRefreshing || isLoading || isReloading) {
  //     // prevent call when refreshing changes to false
  //     getData();
  //   }
  // }, [isRefreshing, isLoading]);

  // const handleEndReached = async () => {
  //   // Temp fix for adding the whole list at the end of the filtered list. This is because get_clients doesnt support searching, and I am now using 2
  //   // api calls, one for searching (get_clients_search), and a normal one (get_clients). The one for searching does not support no search TextInput.
  //   if (keywords !== '') {
  //     return;
  //   }

  //   if (!hasLoadedLast) {
  //     const newData = await getNextPage(clients.length, keywords);

  //     if (!newData?.length || newData.length < LIMIT) {
  //       setHasLoadedLast(true);
  //     }

  //     if (newData?.length > 0) {
  //       setClients((prevData) => prevData.concat(newData));
  //     }
  //   }
  // };

  // const searchClients = async (reset?: boolean) => {
  //   setSpinner(true);

  //   if (keywords === '' || reset) {
  //     let data = await getNextPage(0, keywords);
  //     setClients(data);
  //     setSpinner(false);
  //     return;
  //   }

  //   const { data: res } = await request.runAction('get_clients_search', {
  //     match: keywords,
  //   });

  //   setClients(res);
  //   setSpinner(false);
  // };

  // if (spinner) return <ActivityIndicator size={'large'} />;
  // console.log(clients, 'CLIENTS');

  const renderView = (item: {
    id: string;
    avatar: string;
    name?: string;
    surname?: string;
    phone: string;
    category_id: string;
  }) => {
    const { id, avatar, name = '', surname = '', phone, category_id } = item;

    if (category_id === '-1') {
      return null;
    }

    return (
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          marginBottom: theme.space.m,
          justifyContent: 'space-between',
        }}
        onPress={() =>
          navigation.navigate(SCREENS.WALLET_LIST, { client_id: id })
        }>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#bebebe',
              borderRadius: 50,
              width: 50,
              height: 50,
              marginRight: theme.space.s,
            }}>
            <Avatar
              style={{
                width: 50,
                height: 50,
                borderRadius: 50,
              }}
              uri={avatar}
              title={`${name ? name[0] : ''}${surname ? surname[0] : ''}`}
            />
          </View>

          <View>
            <CustomText>{`${name} ${surname}`}</CustomText>
            <CustomText>{phone}</CustomText>
          </View>
        </View>

        <IconComponent
          size={25}
          name="chevron-right"
          iconSet="MaterialCommunityIcons"
        />
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={{
        paddingHorizontal: theme.space.s,
        flex: 1,
      }}>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',
          borderBottomWidth: 1,
          borderBottomColor: 'grey',
        }}>
        <IconComponent size={20} name="search" iconSet="Feather" />
        <TextInput
          value={keywords}
          onChangeText={(text: any) => {
            setKeywords(text);
            if (text === '') {
              dispatch(getClientsAction({ firstPage: true }));
            }
          }}
          onEndEditing={() => handleSearch()}
          placeholderTextColor={theme.colors.contrast}
          placeholder={translate(
            messages.search.scope,
            messages.search.options,
          )}
        />
      </View>
      <FlatList
        style={{ marginTop: 10 }}
        data={clients}
        renderItem={({ item }) => renderView(item)}
        onEndReached={() => {
          if (keywords === '') {
            dispatch(getClientsAction({}));
          }
        }}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={isRefreshing}
        //     onRefresh={() => setIsRefreshing(true)}
        //   />
        // }
        ListFooterComponent={
          ((isReloading || !hasLoadedLast) && keywords === '' && (
            <ActivityIndicator
              size={'large'}
              style={{
                marginBottom: theme.space.s,
              }}
            />
          )) ||
          undefined
        }
      />
    </View>
  );
}
