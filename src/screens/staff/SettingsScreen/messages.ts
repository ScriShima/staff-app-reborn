/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup';

const messages = {
  Setup: {
    scope: `${scope}.Setup`,
    options: {
      defaultValue: 'Setup',
    },
  },

  //  Account
  AccountSetup: {
    scope: `${scope}.AccountSetup`,
    options: {
      defaultValue: 'Account Setup',
    },
  },

  AccountSettings: {
    scope: `${scope}.AccountSettings`,
    options: {
      defaultValue: 'Account Settings',
    },
  },
  accDesc: {
    scope: `${scope}.accDesc`,
    options: {
      defaultValue: 'Manage settings such as your business name and time zone',
    },
  },
  CreateForm: {
    scope: `${scope}.CreatForm`,
    options: {
      defaultValue: 'Create Meeting Form',
    },
  },
  formDesc: {
    scope: `${scope}.formDesc`,
    options: {
      defaultValue: 'Create a meeting form for prospects and customers',
    },
  },
  Shifts: {
    scope: `${scope}.Shifts`,
    options: {
      defaultValue: 'Shifts',
    },
  },
  shiftsDesc: {
    scope: `${scope}.shiftsDesc`,
    options: {
      defaultValue: 'Add and modify your work shifts here.',
    },
  },

  Locations: {
    scope: `${scope}.Locations`,
    options: {
      defaultValue: 'Locations',
    },
  },
  locsDesc: {
    scope: `${scope}.locsDesc`,
    options: {
      defaultValue: 'Manage multiple outlets for your business',
    },
  },
  Resources: {
    scope: `${scope}.Resources`,
    options: {
      defaultValue: 'Resources',
    },
  },
  resDesc: {
    scope: `${scope}.resDesc`,
    options: {
      defaultValue:
        'Set up bookable resources such as rooms, chairs or quipment',
    },
  },
  ResourceCategories: {
    scope: `${scope}.ResourceCategories`,
    options: {
      defaultValue: 'Resource Categories',
    },
  },
  resCatDesc: {
    scope: `${scope}.resCatDesc`,
    options: {
      defaultValue: 'Set up resource categories',
    },
  },
  OnlineBooking: {
    scope: `${scope}.OnlineBooking`,
    options: {
      defaultValue: 'Online Booking',
    },
  },
  onlineDesc: {
    scope: `${scope}.onlineDesc`,
    options: {
      defaultValue:
        'Adjust your business info and profile images displayed online',
    },
  },
  MarketingEmail: {
    scope: `${scope}.MarketingEmail`,
    options: {
      defaultValue: 'Marketing - Email',
    },
  },
  emailDesc: {
    scope: `${scope}.emailDesc `,
    options: {
      defaultValue:
        'Boost sales and fill your calendar with intelligent marketing tools',
    },
  },
  MarketingSMS: {
    scope: `${scope}.MarketingSMS`,
    options: {
      defaultValue: 'Marketing - SMS',
    },
  },
  smsDesc: {
    scope: `${scope}.smsDesc`,
    options: {
      defaultValue:
        'Boost sales and fill your calendar with intelligent marketing tools',
    },
  },
  CardProcessing: {
    scope: `${scope}.CardProcessing`,
    options: {
      defaultValue: 'Card Processing',
    },
  },
  cardDesc: {
    scope: `${scope}.cardDesc`,
    options: {
      defaultValue:
        'Set up your bank account to receive funds from client cards',
    },
  },
  ClientMessages: {
    scope: `${scope}.ClientMessages`,
    options: {
      defaultValue: 'Client Messages',
    },
  },
  messagesDesc: {
    scope: `${scope}.messagesDesc`,
    options: {
      defaultValue: 'Review messages sent to cleints about their appointments',
    },
  },
  BillingActivity: {
    scope: `${scope}.BillingActivity`,
    options: {
      defaultValue: 'Billing Activity',
    },
  },
  billActivityDesc: {
    scope: `${scope}.billActivityDesc`,
    options: {
      defaultValue:
        'View your billing statements and detailed transaction history',
    },
  },
  BillingDetails: {
    scope: `${scope}.BillingDetails`,
    options: {
      defaultValue: 'Billing Details',
    },
  },
  billDetailsDesc: {
    scope: `${scope}.billDetailsDesc`,
    options: {
      defaultValue:
        'Set your payment method and details displayed on invoices issued to you',
    },
  },
  Wallet: {
    scope: `${scope}.Wallet`,
    options: {
      defaultValue: 'Wallet',
    },
  },
  SyncContacts: {
    scope: `${scope}.SyncStaff`,
    options: {
      defaultValue: 'Staff Setup Sync',
    },
  },
  SyncContactsDesc: {
    scope: `${scope}.SyncStaffDesc`,
    options: {
      defaultValue: 'Sync all your data',
    },
  },
  walletDesc: {
    scope: `${scope}.walletDesc`,
    options: {
      defaultValue:
        'View the transaction history for each client, as well as current account balances',
    },
  },
  TopUpCredits: {
    scope: `${scope}.TopUpCredits`,
    options: {
      defaultValue: 'Top-Up Credits',
    },
  },
  topUpDesc: {
    scope: `${scope}.topUpDesc`,
    options: {
      defaultValue: 'Top-up your credit and purchase SMS bundles.',
    },
  },

  // PoS
  PointSale: {
    scope: `${scope}.PointSale`,
    options: {
      defaultValue: 'Point of Sale',
    },
  },
  InvoiceTemplate: {
    scope: `${scope}.InvoiceTemplate`,
    options: {
      defaultValue: 'Invoice Template',
    },
  },
  templateDesc: {
    scope: `${scope}.templateDesc`,
    options: {
      defaultValue:
        'Configure details displayed on invoices issued to your clients',
    },
  },
  InvoiceSquencing: {
    scope: `${scope}.InvoiceSquencing`,
    options: {
      defaultValue: 'Invoice Squencing',
    },
  },
  seqDesc: {
    scope: `${scope}.seqDesc`,
    options: {
      defaultValue: 'Set custom prefixes and number sequence for invoices',
    },
  },
  Taxes: {
    scope: `${scope}.Taxes`,
    options: {
      defaultValue: 'Taxes',
    },
  },
  taxesDesc: {
    scope: `${scope}.taxesDesc`,
    options: {
      defaultValue: 'Manage tax rates that apply to items sold at checkout',
    },
  },
  PaymentTypes: {
    scope: `${scope}.PaymentTypes`,
    options: {
      defaultValue: 'Payment Types',
    },
  },
  paymentDesc: {
    scope: `${scope}.paymentDesc `,
    options: {
      defaultValue: 'Set up manual payments types for use during checkout',
    },
  },
  MerchantAccount: {
    scope: `${scope}.MerchantAccount`,
    options: {
      defaultValue: 'Merchant Account',
    },
  },
  merchantDesc: {
    scope: `${scope}.merchantDesc `,
    options: {
      defaultValue: 'Integrate payment types',
    },
  },

  DiscountTypes: {
    scope: `${scope}.DiscountTypes`,
    options: {
      defaultValue: 'Discount Types',
    },
  },
  discountDesc: {
    scope: `${scope}.discountDesc`,
    options: {
      defaultValue: 'Set up manual discount types for use during checkout',
    },
  },
  SalesSettings: {
    scope: `${scope}.SalesSettings`,
    options: {
      defaultValue: 'Sales Settings',
    },
  },
  salesDesc: {
    scope: `${scope}.salesDesc`,
    options: {
      defaultValue:
        'Manage the default voucher expiry period and staff commissions',
    },
  },

  // Client
  ClientSettings: {
    scope: `${scope}.ClientSettings`,
    options: {
      defaultValue: 'Client Settings',
    },
  },
  ReferralSources: {
    scope: `${scope}.ReferralSources`,
    options: {
      defaultValue: 'Referral Sources',
    },
  },
  refDesc: {
    scope: `${scope}.refDesc`,
    options: {
      defaultValue:
        'Set up custom sources to track how clients found your business',
    },
  },
  ClientNotificationsEmail: {
    scope: `${scope}.ClientNotificationsEmail`,
    options: {
      defaultValue: 'Client Notifications - Email',
    },
  },
  ClientNotificationsSMS: {
    scope: `${scope}.ClientNotificationsSMS`,
    options: {
      defaultValue: 'Client Notifications - SMS',
    },
  },
  notifDesc: {
    scope: `${scope}.notifDesc`,
    options: {
      defaultValue:
        'Manage messages which send to clients about their appointments',
    },
  },
  CancellationReasons: {
    scope: `${scope}.CancellationReasons`,
    options: {
      defaultValue: 'Cancellation Reasons',
    },
  },
  cancelDesc: {
    scope: `${scope}.cancelDesc`,
    options: {
      defaultValue: 'Track why clients did not arrive for their appointments',
    },
  },

  //  POS
  AppSettings: {
    scope: `${scope}.AppSettings`,
    options: {
      defaultValue: 'App Settings',
    },
  },
  Language: {
    scope: `${scope}.Language`,
    options: {
      defaultValue: 'Language',
    },
  },
  langDesc: {
    scope: `${scope}.langDesc`,
    options: {
      defaultValue: 'Change app language',
    },
  },
  ReferFriend: {
    scope: `${scope}.ReferFriend`,
    options: {
      defaultValue: 'Refer a Friend. Reward Yourself',
    },
  },
  Share: {
    scope: `${scope}.Share`,
    options: {
      defaultValue: 'Share',
    },
  },
  openHours: {
    scope: `${scope}.OpenHours`,
    options: {
      defaultValue: 'Opening hours',
    },
  },
  ShareLink: {
    scope: `${scope}.ShareLink`,
    options: {
      defaultValue: 'Share the link:',
    },
  },
  shareDesc: {
    scope: `${scope}.shareDesc`,
    options: {
      defaultValue: 'Share your link anywhere',
    },
  },
  openHoursDesc: {
    scope: `${scope}.shareOpenHourse`,
    options: {
      defaultValue: 'Set up the opening hours of your business',
    },
  },
  SyncSettings: {
    scope: `${scope}.SyncSettings`,
    options: {
      defaultValue: 'Sync Settings',
    },
  },
  syncDesc: {
    scope: `${scope}.syncDesc`,
    options: {
      defaultValue: 'Set up syncing with your contacts, calendar and more',
    },
  },
};

export default messages;
