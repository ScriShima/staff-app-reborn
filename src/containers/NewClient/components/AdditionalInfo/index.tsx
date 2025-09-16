import React, { useCallback, useState } from 'react';
import { View, TouchableHighlight } from 'react-native';

import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';

import useTheme from 'hooks/useTheme';
import { makeStyles } from 'containers/NewClient/styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import IconComponent from 'components/IconComponent/IconComponent';
import CustomText from 'components/CustomText';

const AdditionalInfo = () => {
  const theme = useTheme();
  const styles = makeStyles();
  const navigation = useNavigation();
  const [addressObj, setAddressObj] = useState<{
    address: string;
    postcode: string;
  }>();

  const [info, setInfo] = useState<{
    sex: string;
    dom: string;
  }>();

  useFocusEffect(
    useCallback(() => {
      async function getInfo() {
        const GetInfoData = await AsyncStorage.getItem('@infoData');
        console.log(GetInfoData);
        if (!GetInfoData) return;

        setInfo(JSON.parse(GetInfoData));
      }
      async function getAddress() {
        const GetAddressData = await AsyncStorage.getItem('@AddressData');
        if (!GetAddressData) return;

        setAddressObj(JSON.parse(GetAddressData));
      }
      getAddress();
      getInfo();
    }, []),
  );

  return (
    <View>
      <View style={styles.additionalInfo}>
        <CustomText
          style={{
            color: theme.colors.textColor,
            fontSize: 16,
            fontWeight: '600',
          }}>
          Additional Information
        </CustomText>
      </View>
      <View>
        <TouchableHighlight
          activeOpacity={0.6}
          underlayColor="#DDDDDD"
          style={styles.rowButton}
          onPress={() => {
            navigation.navigate(SCREENS.INFO as never, { info });
          }}>
          <>
            <CustomText style={{ color: theme.colors.textColor, fontSize: 18 }}>
              Personal information
            </CustomText>
            <IconComponent
              name="chevron-right"
              iconSet="MaterialCommunityIcons"
              size={20}></IconComponent>
          </>
        </TouchableHighlight>

        <TouchableHighlight
          activeOpacity={0.6}
          underlayColor="#DDDDDD"
          style={styles.rowButton}
          onPress={() => {
            navigation.navigate(SCREENS.ADDRESS_DETAILS as never, {
              addressObj,
            });
          }}>
          <>
            <CustomText style={{ color: theme.colors.textColor, fontSize: 18 }}>
              Address Details
            </CustomText>
            <IconComponent
              name="chevron-right"
              iconSet="MaterialCommunityIcons"
              size={20}></IconComponent>
          </>
        </TouchableHighlight>
        <CustomText
          style={{
            color: theme.colors.textColor,
            fontSize: theme.fontSizes.small,
            marginBottom: theme.space.s,
          }}>
          {addressObj?.address} {addressObj?.postcode}
        </CustomText>
      </View>
    </View>
  );
};

export default AdditionalInfo;
