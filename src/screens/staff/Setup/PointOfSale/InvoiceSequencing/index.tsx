import React, { useState, useEffect } from 'react';
import { FlatList, TouchableHighlight, Share } from 'react-native';
import { Container, Content, View } from 'native-base';
import LinearGradient from 'react-native-linear-gradient';
import { MobileAPI } from 'Services';
import { Header } from 'Components';
import { palette } from 'Theme';
import Styles from './Style';
import { translate } from 'i18n';
import messages from '../messages';
import CustomText from 'components/CustomText';

const InvoiceSequencing = () => {
  const [vouchers, setVouchers] = useState([]);
  const [screenHeight, setScreenHeight] = useState(0);

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [vouchers]);

  const fetchCoupons = async () => {
    const response = await MobileAPI.getInstance().runAction(
      'get_staff_coupons',
    );
    setVouchers(response.data);
  };

  const onContentSizeChange = (contentWidth, contentHeight) => {
    setScreenHeight(contentHeight);
  };

  const handleAdd = (newVoucher) => {
    const cloneVouchers = [...vouchers, newVoucher];
    setVouchers(cloneVouchers);
  };

  const onRemoveItem = (item) => {
    const updatedVouchers = vouchers.filter(
      (itemF) => item.code !== itemF.code,
    );
    setVouchers(updatedVouchers);
  };

  const onShare = async (item) => {
    try {
      const result = await Share.share({
        message:
          translate(messages.yourVoucher.scope, messages.yourVoucher.options) +
          item.code,
      });
      if (result.action === Share.sharedAction) {
        // Handle shared action
      } else if (result.action === Share.dismissedAction) {
        // Handle dismissed action
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <Container>
      <Header
        title={translate(
          messages.contactSupport.scope,
          messages.contactSupport.options,
        )}
      />
      <Content contentContainerStyle={Styles.layoutDefault}>
        <LinearGradient
          colors={[palette.primary, palette.secondary]}
          style={Styles.bgImg}
        />
        <View style={Styles.offerLayout}>
          <FlatList
            data={vouchers}
            extraData={vouchers}
            showsHorizontalScrollIndicator={false}
            ListHeaderComponent={
              <View style={Styles.infoContainer}>
                <CustomText style={Styles.infoTitle}>
                  {translate(
                    messages.incraseSales.scope,
                    messages.incraseSales.options,
                  )}
                </CustomText>
                <CustomText style={Styles.infoDescription}>
                  {translate(
                    messages.clientsBuyVouchersOnline.scope,
                    messages.clientsBuyVouchersOnline.options,
                  )}
                </CustomText>
                <TouchableHighlight style={Styles.btnContainer}>
                  <CustomText style={Styles.btnTextContainer}>
                    {translate(
                      messages.learnMore.scope,
                      messages.learnMore.options,
                    )}
                  </CustomText>
                </TouchableHighlight>
              </View>
            }
          />
        </View>
      </Content>
    </Container>
  );
};

export default InvoiceSequencing;
