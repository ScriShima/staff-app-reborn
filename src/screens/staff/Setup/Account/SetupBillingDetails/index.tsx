import React, { useEffect, useState } from 'react';
import { FlatList, TouchableHighlight, Share, View } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import Styles from './Style';
import { request } from 'utils';
import CustomText from 'components/CustomText';

const SetupBillingDetails: React.FC<ISetupBillingDetailsProps> = () => {
  const [vouchers, setVouchers] = useState([]);

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    fetchCoupons();
  }, [vouchers]);

  const fetchCoupons = async () => {
    const { data: response } = await request.runAction('get_staff_coupons', {});
    setVouchers(response.data);
  };

  const handleAdd = (newVoucher: any) => {
    setVouchers([...vouchers, newVoucher]);
  };

  const onRemoveItem = (item: { code: any }) => {
    setVouchers(vouchers.filter((itemF) => item.code !== itemF.code));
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
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <View style={Styles.container}>
      {/* <Header
        title={translate(
          messages.contactSupport.scope,
          messages.contactSupport.options,
        )}
      /> */}
      {/* <LinearGradient
        colors={[palette.primary, palette.secondary]}
        style={Styles.bgImg}
      /> */}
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
          }
        />
      </View>
    </View>
  );
};

export interface ISetupBillingDetailsProps {}

export default SetupBillingDetails;
