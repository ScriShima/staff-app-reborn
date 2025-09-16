import React, { useState } from 'react';
import { View, FlatList, ActivityIndicator, SafeAreaView } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import moment from 'moment';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { request } from 'utils';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';
import { SCREENS } from 'navigators/constants';
import CustomText from 'components/CustomText';

const ResourceCatList = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const [resources, setResources] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const getData = async () => {
    try {
      const {
        data: { data },
      } = await request.runAction('get_staff_resource_categories', {});
      setResources(data);
      setIsLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getData();
    }, []),
  );

  const handleAdd = () => {
    navigation.navigate(SCREENS.ADD_EDIT_RESOURCE_CATEGORY, {});
  };

  const handleEdit = (cat: any) => {
    navigation.navigate(SCREENS.ADD_EDIT_RESOURCE_CATEGORY, { cat });
  };

  if (isLoading) return <ActivityIndicator size={'large'} />;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        contentContainerStyle={{
          flex: 1,
          paddingHorizontal: theme.space.xs,
          paddingTop: theme.space.s,
        }}
        data={resources}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: theme.space.s,
            }}>
            <View>
              <CustomText>
                {moment(item.date_added).format('ddd, DD MMM YYYY, HH:mm')}
              </CustomText>
              <CustomText>{item.name}</CustomText>
              <CustomText>{item.notes}</CustomText>
            </View>
            <RoundButton
              saveButton
              title={translate(messages.edit.scope, messages.edit.options)}
              onPress={() => handleEdit(item)}></RoundButton>
          </View>
        )}
      />
      <RoundButton
        style={{
          marginHorizontal: theme.space.xs,
          paddingVertical: theme.space.xs,
        }}
        saveButton
        title={translate(messages.addResCat.scope, messages.addResCat.options)}
        onPress={handleAdd}
      />
    </SafeAreaView>
  );
};

export default ResourceCatList;
