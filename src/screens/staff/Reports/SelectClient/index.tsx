import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { translate } from 'i18n';
import messages from '../messages';
import useTheme from 'hooks/useTheme';
import { request } from 'utils';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import Avatar from 'components/Avatar';
import { SCREENS } from 'navigators/constants';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectClientsList,
  selectRefreshing,
} from 'containers/ContactsList/slice/selectors';
import useClientsListSlice from 'containers/ContactsList/slice';
import {
  getClientsAction,
  getClientsSearchAction,
} from 'containers/ContactsList/slice/actions';

const LIMIT = 10;

async function getNextPage(offset: number, keywords: string) {
  if (offset < 0) {
    throw new Error('Invalid offset!');
  }

  if (keywords !== '') {
    const {
      data: { data },
    } = await request.runAction('search_client', {
      search: keywords,
    });

    return data;
  } else {
    const {
      data: { data },
    } = await request.runAction('get_clients', {
      from: offset,
      to: LIMIT,
    });

    return data;
  }
}

export default function PublicBookingAppointmentEditSelectClient({
  route,
}: {
  route: { params: { category: string } };
}) {
  useClientsListSlice();
  const navigation = useNavigation();
  const theme = useTheme();
  // const [clients, setClients] = useState({ list: [] });
  const dispatch = useDispatch();
  const clients = useSelector(selectClientsList);

  const [keywords, setKeywords] = useState('');

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isReloading, setIsReloading] = useState(false);
  const [hasLoadedLast, setHasLoadedLast] = useState(false);
  const refreshing = useSelector(selectRefreshing);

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
  // async function getAllClients() {
  //   try {
  //     const data = await getNextPage(0, keywords);

  //     if (data?.length < LIMIT) {
  //       setHasLoadedLast(true);
  //     } else {
  //       setHasLoadedLast(false);
  //     }

  //     setClients(data);
  //   } catch (e) {
  //     console.error(
  //       `[Staff > Contacts > List]: runAction(get_clients): ${e}`,
  //     );
  //   }
  // }

  //   async function getData() {
  //     await Promise.all([getAllClients()]);

  //     setIsRefreshing(false);
  //     setIsLoading(false);
  //     setIsReloading(false);
  //   };

  // if (isRefreshing || isLoading || isReloading) {
  //   getData().then((_) => {});
  // }
  // }, [isRefreshing, isLoading, isReloading, keywords]);

  // const handleEndReached = async () => {
  //   // Temp fix for adding the whole list at the end of the filtered list. This is because get_clients doesnt support searching, and I am now using 2
  //   // api calls, one for searching (get_clients_search), and a normal one (get_clients). The one for searching does not support no search input.
  //   if (keywords !== '') {
  //     return;
  //   }

  //   if (!hasLoadedLast) {
  //     const newData = await getNextPage(clients?.list.length, keywords);

  //     if (!newData?.length || newData.length < LIMIT) {
  //       setHasLoadedLast(true);
  //     }

  //     if (newData?.length > 0) {
  //       setClients((prevData) => prevData.concat(newData));
  //     }
  //   }
  // };

  // const searchClients = async () => {
  //   setSpinner(true);

  //   if (keywords === '') {
  //     let data = await getNextPage(0, keywords);
  //     setClients(data);

  //     return;
  //   }

  //   const { data: res } = await request.runAction('get_clients_search', {
  //     match: keywords,
  //   });

  //   setClients(res);
  //   setSpinner(false);
  // };

  const selectClient = (client: { id: any; name: any }) => {
    navigation.navigate(SCREENS.SELECT_DATE, {
      client_id: client.id,
      category: route.params.category,
      clientName: client.name,
    });
  };

  const renderItem = ({ item: client }: { item: any }) => {
    const { avatar, name = '', surname = '', phone, category_id } = client;

    if (category_id === '-1') {
      return null;
    }

    return (
      <TouchableOpacity
        style={{ flexDirection: 'row', marginBottom: theme.space.m }}
        onPress={() => selectClient(client)}>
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
      </TouchableOpacity>
    );
  };

  return (
    <View>
      {console.log(clients, 'CLIENTS')}
      <View
        style={{
          marginTop: 10,
          borderRadius: 4,
          marginHorizontal: theme.space.s,
          backgroundColor: theme.colors.background,
          flexDirection: 'row',
          alignItems: 'center',
          paddingLeft: 10,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 3,
          },
          shadowOpacity: 0.27,
          shadowRadius: 4.65,
          paddingVertical: Platform.OS === 'ios' ? theme.space.s : 0,
          elevation: 6,
        }}>
        <IconComponent
          style={{ marginRight: theme.space.s }}
          name="search"
          iconSet="Feather"
          size={20}
        />
        <TextInput
          value={keywords}
          onChangeText={setKeywords}
          onEndEditing={() => handleSearch()}
          placeholderTextColor={theme.colors.contrast}
          placeholder={translate(
            messages.Search.scope,
            messages.Search.options,
          )}
        />
      </View>
      <FlatList
        contentContainerStyle={{
          paddingHorizontal: theme.space.s,
          paddingTop: theme.space.s,
        }}
        data={clients}
        renderItem={renderItem}
        onEndReached={() => {
          if (keywords === '') {
            dispatch(getClientsAction({}));
          }
        }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => setIsRefreshing(true)}
          />
        }
        ListFooterComponent={
          ((isReloading || !hasLoadedLast) && keywords === '' && (
            <View
              style={{
                justifyContent: 'center',
                paddingBottom: 100,
              }}>
              <ActivityIndicator color={theme.colors.primary} />
              <CustomText style={{ textAlign: 'center', marginTop: '5%' }}>
                Downloading data from the server
              </CustomText>
            </View>
          )) ||
          null
        }
      />
    </View>
  );
}
