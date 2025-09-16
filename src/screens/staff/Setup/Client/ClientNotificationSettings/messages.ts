export const scope = 'app.screen.setup.client.clientNotificationSettings'

const messages = {
  voucher: {
    scope: `${scope}.voucher`,
    options: {
      defaultValue: 'Your Voucher is | ',
    },
  },
  contact: {
    scope: `${scope}.contact`,
    options: {
      defaultValue: 'Contact support',
    },
  },
  increaseSale: {
    scope: `${scope}.increaseSale`,
    options: {
      defaultValue: 'Increase sales by selling vouchers online with Clinic Software Pro',
    },
  },
  clientBuyVouchers: {
    scope: `${scope}.clientBuyVouchers`,
    options: {
      defaultValue: 'Let clients buy your vouchers online through the Clinic Software marketplace and via direct booking links by enabling Clinic Software Pro.',
    },
  },
  learnMore: {
    scope: `${scope}.learnMore`,
    options: {
      defaultValue: 'Learn More',
    },
  },
}

export default messages