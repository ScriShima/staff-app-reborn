import React from 'react'
import { Image } from 'react-native'
import { Container, Content, ListItem, Text, View } from 'native-base'
import { Header } from 'Components'
import Styles from './Style';

const payments = [
  {
    name: 'ClinicSoftware',
    description: "In order to activate one of the below merchant accounts please send an email at contact@ClinicSoftware.com with your business name and your contact details, phone, email, company name and representative.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/logo.png')
  },
  {
    name: 'Alipay',
    description: "Alipay enables Chinese consumers to pay directly via online transfer from their bank account. Customers are redirected to Alipay's payment page to log in and approve payments.",
    pending: true,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/alipay.png')
  },
  {
    name: 'Bacs Direct Debit',
    description: "Bacs Direct Debit enables customers in the UK to pay by providing their bank account details. Customers must accept a mandate authorising you to debit their account.",
    pending: false,
    configure: true,
    icon: require('@clinic/assets/icons/MerchantAccount/bacs.png')
  },
  {
    name: 'Bancontact',
    description: "Accept payments using Bancontact, Belgium's most popular payment method.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/bancontact.png')
  },
  {
    name: 'Cartes Bancaires',
    description: "Cartes Bancaires is France’s local card network.",
    pending: true,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/cartes.png')
  },
  {
    name: 'EPS',
    description: "EPS enables customers in Austria to pay directly via online payouts from their bank account. Customers are redirected to their bank's payment page to log in and approve payments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/eps.png')
  },
  {
    name: 'Giropay',
    description: "Giropay enables customers in Germany to pay directly via online payouts from their bank account. Customers are redirected to their bank's payment page to log in and approve payments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/giropay.png')
  },
  {
    name: 'iDEAL',
    description: "iDEAL enables customers in the Netherlands to pay directly via online payouts from their bank account. Customers are redirected to their bank's payment page to log in and approve payments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/ideal.png')
  },
  {
    name: 'Klarna (Beta)',
    description: "Klarna provides customers in Europe and in the US flexible financing to ease purchases online (such as pay at delivery and instalments).",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/klarna.png')
  },
  {
    name: 'Multibanco',
    description: "Multibanco enables customers in Portugal to pay directly via online payouts from their bank account. Customers are redirected to their bank's payment page or nearby ATM to log in and approve payments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/multibanco.png')
  },
  {
    name: 'Przelewy24',
    description: "Przelewy24 (P24) enables customers in Poland to pay directly via online payouts from their bank account. Customers are redirected to their bank's payment page to log in and approve payments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/prz.png')
  },
  {
    name: 'SEPA Direct Debit',
    description: "SEPA Direct Debit enables customers in the Single Euro Payments Area (SEPA) to pay by providing their bank account details. Customers must accept a mandate authorising you to debit their account.",
    pending: false,
    configure: true,
    icon: require('@clinic/assets/icons/MerchantAccount/sepa.png')
  },
  {
    name: 'Sofort',
    description: "Sofort enables customers in Austria, Belgium, Germany, Italy, Netherlands and Spain to pay via direct online payouts from their bank accounts. Customers log into Sofort's payment page to approve payments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/sofort.png')
  },
  {
    name: 'WeChat Pay',
    description: "WeChat Pay enables Chinese consumers to pay directly via online transfer from their account. Customers are given a QR Code to scan using their WeChat mobile application to approve payments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/wechat.png')
  },
  {
    name: 'Afterpay Clearpay',
    description: "Afterpay Clearpay is a buy now pay later method that enables customers in the US, the UK, Australia and New Zealand to pay in 4 instalments.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/afterpay.png')
  },
  {
    name: 'Secure Remote Commerce',
    description: "Enables you to add a Secure Remote Commerce button on your site.",
    pending: false,
    configure: false,
    icon: require('@clinic/assets/icons/MerchantAccount/secure.png')
  }
]

export default class extends React.Component {
  render() {
    return (
      <Container>
        <Header title="Merchant Account" />
        <Content >
          {payments.map((item, index) => {
            return (
              <ListItem key={index} style={{ flexDirection: 'column' }}>
                  <View style={{ flexDirection: 'row', alignItems :'center', alignSelf: 'flex-start', marginBottom: 10, marginLeft: '3%' }}>
                    <Image style={Styles.image} source={item.icon} />
                    <Text style={{ marginLeft: 10, fontSize: 18 }}>{item.name}</Text>
                  </View>
                  <Text style={{ fontSize: 13, width: '95%', alignSelf: 'flex-start', marginLeft: '3%' }}>{item.description}</Text>
              </ListItem>
            )
          })}
        </Content>
      </Container>
    )
  }
}