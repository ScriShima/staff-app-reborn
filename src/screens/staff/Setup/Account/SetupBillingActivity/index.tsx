import React, { useEffect, useState } from 'react';
import { FlatList, TouchableHighlight } from 'react-native';
import { Container, View } from 'native-base';
import LinearGradient from 'react-native-linear-gradient';

import { translate } from 'i18n';
import messages from './messages';
import Styles from './Style';
import useTheme from 'hooks/useTheme';
import { request } from 'utils';
import CustomText from 'components/CustomText';

const SetupBillingActivity = () => {
  const theme = useTheme();
  const [vouchers, setVouchers] = useState([]);

  const fetchCoupons = async () => {
    const response = await request.runAction('get_staff_coupons', {});
    setVouchers(response.data);
  };

  useEffect(() => {
    fetchCoupons();
  }, [vouchers]);

  const renderHeader = () => (
    <View style={Styles.infoContainer}>
      <CustomText style={Styles.infoTitle}>
        {translate(messages.incraseSales.scope, messages.incraseSales.options)}
      </CustomText>
      <CustomText style={Styles.infoDescription}>
        {translate(messages.buyVouchers.scope, messages.buyVouchers.options)}
      </CustomText>
      <TouchableHighlight style={Styles.btnContainer}>
        <CustomText style={Styles.btnTextContainer}>
          {translate(messages.learnMore.scope, messages.learnMore.options)}
        </CustomText>
      </TouchableHighlight>
    </View>
  );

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
            ListHeaderComponent={renderHeader}
          />
        </View>
      </View>
    </Container>
  );
};

export default SetupBillingActivity;
