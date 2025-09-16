import React, { useState } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import moment from 'moment';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import { request } from 'utils';
import { RoundButton } from 'components/RoundButton';
import { useSelector } from 'react-redux';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { SCREENS } from 'navigators/constants';
import CustomText from 'components/CustomText';

function ResourcesList() {
  const theme = useTheme();
  const navigation = useNavigation();
  const user = useSelector(selectUser);
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getData = async () => {
    const salon_id = user.reference_data.salon;

    try {
      const {
        data: { data },
      } = await request.runAction('get_staff_resources', {
        salon_id: salon_id,
      });

      setResources(data !== 'no data found' ? data : []);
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
    navigation.navigate(SCREENS.ADD_EDIT_RESOURCE, {});
  };

  const handleEdit = (resource: any) => {
    navigation.navigate(SCREENS.ADD_EDIT_RESOURCE, { resource: resource });
  };
  if (isLoading) return <ActivityIndicator size={'large'} />;

  return (
    <View style={{ paddingHorizontal: theme.space.s }}>
      <FlatList
        contentContainerStyle={{ marginTop: theme.space.s }}
        data={resources}
        showsVerticalScrollIndicator={false}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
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
              style={[{ backgroundColor: theme.colors.primary }]}
              onPress={() => handleEdit(item)}
            />
          </View>
        )}
      />
      <RoundButton
        saveButton
        title={translate(messages.addRes.scope, messages.addRes.options)}
        onPress={handleAdd}
      />
    </View>
  );
}

export default ResourcesList;
