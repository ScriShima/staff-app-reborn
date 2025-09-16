import React, { useEffect, useState } from 'react';
import { FlatList, TouchableHighlight, Share, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Container } from 'native-base';
import Styles from './Style';
import useTheme from 'hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { request } from 'utils';

const SalesSettings = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  const [vouchers, setVouchers] = useState([]);
  const [screenHeight, setScreenHeight] = useState(0);

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [vouchers]);

  const fetchCoupons = async () => {
    const response = await request.runAction('get_staff_coupons', {});
    setVouchers(response.data);
  };

  return (
    <Container>
      <View style={Styles.layoutDefault}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.secondary]}
          style={Styles.bgImg}
        />
        <View style={Styles.offerLayout}>
          <FlatList
            data={vouchers}
            extraData={vouchers}
            showsHorizontalScrollIndicator={false}
            ListHeaderComponent={
              <View style={Styles.infoContainer}>
                <Text style={Styles.infoTitle}>
                  Increase sales by selling vouchers online with Clinic Software
                  Pro
                </Text>
                <Text style={Styles.infoDescription}>
                  Let clients buy your vouchers online through the Clinic
                  Software marketplace and via direct booking links by enabling
                  Clinic Software Pro.
                </Text>
                <TouchableHighlight
                  style={Styles.btnContainer}
                  onPress={() => navigation.navigate('ContactSupport')}>
                  <Text style={Styles.btnTextContainer}>Learn More</Text>
                </TouchableHighlight>
              </View>
            }
          />
        </View>
      </View>
    </Container>
  );
};

export default SalesSettings;
