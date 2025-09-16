import React from 'react'
import { FlatList, TouchableHighlight, Share, View } from 'react-native'
import { Container, Content } from 'native-base'
import LinearGradient from 'react-native-linear-gradient'
import { MobileAPI } from 'Services'
import { Header } from 'Components'
import { palette } from 'Theme'
import Styles from './Style'
import { translate } from 'i18n'
import messages from './messages'
import CustomText from 'components/CustomText'

export default class extends React.Component {
  state = {
    vouchers: [],
    screenHeight: 0,
  }

  async componentDidMount() {
    await this.fetchCoupons()
  }

  async componentDidUpdate(prevProps, prevState, snapshot) {
    await this.fetchCoupons()
  }

  async fetchCoupons() {
    const response = await MobileAPI.getInstance().runAction('get_staff_coupons', {})
    this.setState({
      vouchers: response.data,
    })
  }

  onContentSizeChange = (contentWidth, contentHeight) => {
    // Save the content height in state
    this.setState({ screenHeight: contentHeight })
  }

  handleAdd = (newVoucher) => {
    const cloneVouchers = [...this.state.vouchers, newVoucher]
    this.setState({ vouchers: cloneVouchers })
  }

  onRemoveItem = item => {
    this.setState(state => {
      const vouchers = state.vouchers.filter((itemF) => item.code !== itemF.code)
      return { vouchers }
    })
  }

  onShare = async (item) => {
    try {
      const result = await Share.share({
        message: translate(messages.voucher.scope, messages.voucher.options) + item.code,
      })
      if (result.action === Share.sharedAction) {
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {
      alert(error.message);
    }
  }

  render() {
    const { vouchers } = this.state;
    return (
      <Container>
        <Header title={translate(messages.contact.scope, messages.contact.options)} />
        <Content contentContainerStyle={Styles.layoutDefault}>
          <LinearGradient colors={[palette.primary, palette.secondary]} style={Styles.bgImg} />
          <View style={Styles.offerLayout}>
            <FlatList
              data={vouchers}
              extraData={vouchers}
              showsHorizontalScrollIndicator={false}
              ListHeaderComponent={(
                <View style={Styles.infoContainer}>
                  <CustomText style={Styles.infoTitle}>
                    {translate(messages.increaseSale.scope, messages.increaseSale.options)}
                  </CustomText>
                  <CustomText style={Styles.infoDescription}>
                    {translate(messages.clientBuyVouchers.scope, messages.clientBuyVouchers.options)}
                  </CustomText>
                  <TouchableHighlight
                    style={Styles.btnContainer}>
                    <CustomText style={Styles.btnTextContainer}>
                      {translate(messages.learnMore.scope, messages.learnMore.options)}
                    </CustomText>
                  </TouchableHighlight>
                </View>
              )}
            />
          </View>
        </Content>
      </Container>
    )
  }
}