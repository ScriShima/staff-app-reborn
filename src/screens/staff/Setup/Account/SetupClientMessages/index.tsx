import React, { useEffect, useState } from 'react';
import { FlatList, TouchableHighlight, Share, View } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import Styles from './Style';
import { request } from 'utils';
import CustomText from 'components/CustomText';

const SetupClientMessages = () => {
  const [vouchers, setVouchers] = useState([]);

  const fetchCoupons = async () => {
    const response = await request.runAction('get_staff_coupons', {});
    setVouchers(response.data);
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [vouchers]);

  const handleAdd = (newVoucher: any) => {
    const cloneVouchers = [...vouchers, newVoucher];
    setVouchers(cloneVouchers);
  };

  const onRemoveItem = (item: { code: any }) => {
    const updatedVouchers = vouchers.filter(
      (itemF) => item.code !== itemF.code,
    );
    setVouchers(updatedVouchers);
  };

  const onShare = async (item: { code: string }) => {
    try {
      const result = await Share.share({
        message:
          translate(messages.yourVoucher.scope, messages.yourVoucher.options) +
          item.code,
      });
      if (result.action === Share.sharedAction) {
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {}
  };

  return (
    <View style={Styles.offerLayout}>
      <FlatList
        data={vouchers}
        extraData={vouchers}
        renderItem={({ item }) => {
          console.log(item);
        }}
        showsHorizontalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={Styles.infoContainer}>
            <CustomText style={Styles.infoTitle}>
              {translate(
                messages.incraseSales.scope,
                messages.incraseSales.options,
              )}
            </CustomText>
            <CustomText style={Styles.infoDescription}>
              {translate(
                messages.buyVouchers.scope,
                messages.buyVouchers.options,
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
        )}
      />
    </View>
  );
};

export default SetupClientMessages;
