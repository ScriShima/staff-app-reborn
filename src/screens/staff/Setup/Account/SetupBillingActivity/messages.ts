/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup.Account.SetupBillingActivity';

const messages = {
  yourVoucher: {
    scope: `${scope}.yourVoucher`,
    options: {
      defaultValue: 'Your Voucher is | ',
    },
  },

  sontactSupport: {
    scope: `${scope}.sontactSupport`,
    options: {
      defaultValue: 'Contact support',
    },
  },
  incraseSales: {
    scope: `${scope}.incraseSales`,
    options: {
      defaultValue:
        'Increase sales by selling vouchers online with Clinic Software Pro',
    },
  },
  buyVouchers: {
    scope: `${scope}.buyVouchers`,
    options: {
      defaultValue:
        'Let clients buy your vouchers online through the Clinic Software marketplace and via direct booking links by enabling Clinic Software Pro.',
    },
  },
  learnMore: {
    scope: `${scope}.learnMore`,
    options: {
      defaultValue: 'Learn More',
    },
  },
};

export default messages;
