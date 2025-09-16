import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import JSONTree from 'react-native-json-tree';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { logOutAction } from 'containers/AuthHelper/slice/actions';
import { SCREENS } from 'navigators/constants';
import useTheme from 'hooks/useTheme';
import IconComponent from 'components/IconComponent/IconComponent';
import Avatar from 'components/Avatar';
interface IDrawerContentProps {
  state: any;
  navigation: any;
  descriptors: any;
}

export const DrawerContent: React.FC<IDrawerContentProps> = ({
  state,
  navigation,
  descriptors,
}: DrawerContentComponentProps) => {
  const styles = makeStyles();
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const theme = useTheme();
  return (
    <DrawerContentScrollView
      style={styles.drawerContentScroll}
      showsVerticalScrollIndicator={false}>
      <View style={styles.drawerHeaderContainer}>
        <View style={styles.headerIconContainer}>
          <Avatar
            size={'large'}
            style={{
              width: 50,
              height: 50,
            }}
            title={user.reference_data.full_name}
            uri={''}
          />
        </View>
        <Text style={{ color: '#ffffff', fontWeight: 'bold' }}>
          {user.reference_data.full_name}{' '}
        </Text>
        <Text style={{ color: '#ffffff' }}>
          ({user.reference_data.user_type})
        </Text>
      </View>
      <View style={styles.drawerBody}>
        <DrawerItemList
          state={state}
          navigation={navigation}
          descriptors={descriptors}
        />
        <DrawerItem
          icon={() => (
            <IconComponent
              iconSet="Entypo"
              name="log-out"
              size={30}
              color={theme.colors.textColor}></IconComponent>
          )}
          label={'LOGOUT'}
          inactiveTintColor={theme.colors.textColor}
          onPress={() => {
            dispatch(logOutAction());
          }}
        />
      </View>
    </DrawerContentScrollView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  headerIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#bebebe',
    borderRadius: 50,
    width: 50,
    height: 50,
    marginRight: theme.space.s,
  },
  drawerContentScroll: {
    backgroundColor: theme.colors.primary,
    paddingRight: theme.space.s,
  },
  drawerHeaderContainer: {
    padding: theme.space.l,
    flexDirection: 'row',
    alignItems: 'center',
  },
  drawerBody: {
    flex: 1,
    backgroundColor: theme.colors.background,
    minHeight: theme.dimensions.height - 100,
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,

    paddingTop: 30,
  },
}));
