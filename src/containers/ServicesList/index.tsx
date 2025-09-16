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
import ServiceComponent from './components/Service';
import ServiceCategoryComponent from './components/ServiceCategory';
import useServicesListSlice from './slice';
import { getServicesAction, toggleServicesAction } from './slice/actions';
import {
  selectError,
  selectLoading,
  selectServicesList,
} from './slice/selectors';
import FloatingButtonAction from 'components/FloatingButtonAction';
import IconComponent from 'components/IconComponent/IconComponent';
import { FloatingAction, IActionProps } from 'react-native-floating-action';
import messages from './messages';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { RoundButton } from 'components/RoundButton';
import { TextInput } from 'react-native';
import { translate } from 'i18n';

const ServicesListContainer: React.FC<IServicesListContainerProps> = ({
  onServiceSelected,
  isBooking,
  fromEdit,
}) => {
  useServicesListSlice();
  const dispatch = useDispatch();
  const theme = useTheme();
  const navigation = useNavigation();

  const [keywords, setKeywords] = useState('');

  const servicesList = useSelector(selectServicesList);
  const error = useSelector(selectError);
  const loading = useSelector(selectLoading);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getServicesAction({ limit: 1000 }));
    }, []),
  );

  const actions: IActionProps[] = [
    {
      render: () => (
        <FloatingButtonAction
          key={'NewCategory'}
          icon={
            <IconComponent
              color="#ffffff"
              iconSet="FontAwesome"
              name={'user-o'}
              size={25}
            />
          }
          messages={messages.NewCategory}
        />
      ),
      name: 'NewCategory',
    },
    {
      render: () => (
        <FloatingButtonAction
          key={'NewService'}
          icon={
            <IconComponent
              color="#ffffff"
              iconSet="Feather"
              name={'check-circle'}
              size={25}
            />
          }
          messages={messages.NewService}
        />
      ),
      name: 'NewService',
    },
  ];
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

  console.log(keywords, filteredServices);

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
                    fromServices={fromEdit !== undefined ? fromEdit : true}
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
      {isBooking ? (
        <></>
      ) : (
        <>
          <FloatingAction
            iconWidth={25}
            iconHeight={25}
            showBackground
            distanceToEdge={{ vertical: 100, horizontal: 15 }}
            color={theme.colors.primary}
            actions={actions}
            actionsPaddingTopBottom={theme.space.xxxs}
            onPressItem={(name) => {
              if (name === 'NewService')
                navigation.navigate(SCREENS.ADD_SERVICES, {});
              if (name === 'NewCategory')
                navigation.navigate(SCREENS.ADD_CATEGORY, {});
            }}
          />
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-around',
            }}>
            <RoundButton
              onPress={() => navigation.navigate(SCREENS.EDIT_SERVICES, {})}
              saveButton
              style={{
                width: 150,
                backgroundColor: theme.colors.primary,
                padding: theme.space.s,
                marginHorizontal: theme.space.s,
                marginVertical: theme.space.xxs,
              }}
              title="Edit services"></RoundButton>
            <RoundButton
              onPress={() =>
                navigation.navigate(SCREENS.SERVICES_LIST, {
                  nextScreen: SCREENS.CHARGE,
                })
              }
              saveButton
              style={{
                width: 150,
                backgroundColor: theme.colors.primary,
                padding: theme.space.s,
                marginHorizontal: theme.space.s,
                marginVertical: theme.space.xxs,
              }}
              title="Add to cart"></RoundButton>
          </View>
        </>
      )}
    </>
  );
};
export interface IServicesListContainerProps {
  onServiceSelected: (service: any) => void;
  isBooking?: boolean;
  fromEdit?: boolean;
}
export default ServicesListContainer;
