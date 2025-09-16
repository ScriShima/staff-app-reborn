import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  SectionList,
  Text,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import JSONTree from 'react-native-json-tree';
import useTheme from 'hooks/useTheme';
import ServiceComponent from '../../../components/Service';
import ServiceCategoryComponent from '../../../components/ServiceCategory';

import {
  selectError,
  selectLoading,
  selectServicesList,
} from '../../../slice/selectors';
import FloatingButtonAction from 'components/FloatingButtonAction';
import IconComponent from 'components/IconComponent/IconComponent';
import { FloatingAction, IActionProps } from 'react-native-floating-action';
import messages from '../../../messages';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { RoundButton } from 'components/RoundButton';
import { TextInput } from 'react-native';
import { translate } from 'i18n';
import useServicesListSlice from 'containers/ServicesList/slice';
import { getServicesAction } from 'containers/ServicesList/slice/actions';

const EditServicesScreen: React.FC<IServicesListContainerProps> = ({
  isBooking,
}) => {
  useServicesListSlice();
  const dispatch = useDispatch();
  const theme = useTheme();
  const navigation = useNavigation();

  const [keywords, setKeywords] = useState('');

  const servicesList = useSelector(selectServicesList);
  const error = useSelector(selectError);
  const loading = useSelector(selectLoading);

  const onServiceSelected = (service) => {
    navigation.navigate(SCREENS.ADD_SERVICES, {
      item: service,
      fromOpen: 'edit',
    });
  };

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getServicesAction({ limit: 1000 }));
    }, []),
  );

  const filteredServices =
    keywords === ''
      ? servicesList
      : servicesList.filter((item) => {
          if (
            item.category_title.toLowerCase().includes(keywords) ||
            item.section_title.toLowerCase().includes(keywords) ||
            item.category_title.toLowerCase().includes(keywords)
          )
            return true;

          return item.data.some((el: { service_title: string }) => {
            return el.service_title
              ?.toLocaleLowerCase()
              .includes(keywords.toLocaleLowerCase());
          });
        });

  return (
    <>
      {/* <JSONTree hideRoot data={{ servicesList, loading, error }} /> */}
      {loading ? (
        <ActivityIndicator size="large" color={theme.colors.primary} />
      ) : (
        servicesList &&
        servicesList.length > 0 && (
          <>
            <View
              style={{
                flexDirection: 'row',
                paddingHorizontal: theme.space.s,
              }}>
              <IconComponent name="search" iconSet="Feather" size={18} />
              <TextInput
                style={{
                  flex: 1,
                  paddingVertical: Platform.OS === 'ios' ? 10 : 0,
                  paddingLeft: theme.space.xxs,
                  color: theme.colors.textColor,
                }}
                onChangeText={(text) => setKeywords(text.toLocaleLowerCase())}
                placeholder={translate(
                  messages.searchService.scope,
                  messages.searchService.options,
                )}
              />
            </View>
            <SectionList
              sections={filteredServices}
              keyExtractor={(item, index) => item + index}
              renderItem={({
                item,
                section: { dataShown, title: sectionTitle },
              }) => (
                <>
                  <ServiceComponent
                    fromServices={false}
                    title={item.service_title}
                    duration={`${item.duration} min`}
                    price={parseInt(item.price)}
                    onServiceSelected={() => {
                      onServiceSelected(item);
                    }}
                  />
                </>
              )}
              SectionSeparatorComponent={() => (
                <View style={{ marginVertical: theme.space.xxs }} />
              )}
              renderSectionHeader={({ section: { title, dataShown } }) => (
                <>
                  <ServiceCategoryComponent
                    onPress={() => {
                      //   dispatch(toggleServicesAction(title));
                    }}
                    dataShown={dataShown}
                    title={title}
                  />
                </>
              )}
            />
          </>
        )
      )}
    </>
  );
};
export interface IServicesListContainerProps {
  onServiceSelected: (service: any) => void;
  isBooking?: boolean;
}
export default EditServicesScreen;
