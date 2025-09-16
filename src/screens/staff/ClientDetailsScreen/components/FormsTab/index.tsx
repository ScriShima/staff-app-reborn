import { useNavigation } from '@react-navigation/native';
import CustomText from 'components/CustomText';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { getClientFormsAction } from 'containers/CurrentClient/slice/actions';
import { getClientForms } from 'containers/CurrentClient/slice/saga';
import {
  selectClient,
  selectClientForms,
  selectLoading,
} from 'containers/CurrentClient/slice/selectors';
import useTheme from 'hooks/useTheme';
import { SCREENS } from 'navigators/constants';
import React, { useEffect } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import RenderHTML from 'react-native-render-html';
import { useDispatch, useSelector } from 'react-redux';
import striptags from 'striptags';
import { request } from 'utils';

const FormsTab: React.FC<IActivityTabProps> = () => {
  const forms = useSelector(selectClientForms);
  const client = useSelector(selectClient);
  const dispatch = useDispatch();

  const theme = useTheme();

  const loading = useSelector(selectLoading);

  const navigation = useNavigation();
  const user = useSelector(selectUser);

  useEffect(() => {
    if (client) dispatch(getClientFormsAction({ id: client.id }));
  }, []);

  const handlePress = async (id: string) => {
    const { data: redirectUrl } = await request.runAction('auth_redirect_url', {
      client_id: client?.id,
      staff_id: 43,
      salon_id: user.reference_data.salon,
    });

    console.log(redirectUrl);
    const handleSuccess = () => {
      navigation.goBack();
    };

    navigation.navigate(SCREENS.STAFF_CONSENT_FORM_WEBVIEW, {
      uri: redirectUrl.data,
      onSuccess: handleSuccess,
      redirectUri:
        'https://appointments.clinicsoftware.com/demo2/my-account/available_consent_forms/sign_form/' +
        id,
    });
  };

  if (loading.clientForms) return <ActivityIndicator></ActivityIndicator>;
  return (
    <FlatList
      contentContainerStyle={{
        paddingHorizontal: theme.space.s,
        marginTop: theme.space.s,
        paddingBottom: 180,
      }}
      data={forms}
      ListEmptyComponent={
        <ListEmptyComponent
          title="No consent forms"
          description="Currently there are no consent forms connected with this client"
        />
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => handlePress(item.id)}
          style={{
            padding: theme.space.s,
            backgroundColor: theme.colors.background,
            ...theme.defaultShadow,
            borderRadius: theme.space.s,
            marginBottom: theme.space.s,
          }}>
          <CustomText style={{ marginBottom: 0 }}>{item?.name}</CustomText>
        </TouchableOpacity>
      )}
    />
  );
};
export interface IActivityTabProps {}
export default FormsTab;
