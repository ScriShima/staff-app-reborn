import { translate } from 'i18n';
import messages from './messages';
import { SCREENS } from 'navigators/constants';

export default [
  {
    title: messages.AccountSetup,
    data: [
      // {
      //   route: SCREENS.BILLING_DETAILS,
      //   title: messages.Locations,
      //   description: messages.locsDesc,
      // },
      // {
      //   route: SCREENS.RESOURCES_LIST,
      //   title: messages.Resources,
      //   description: messages.resDesc,
      // },
      // {
      //   route: SCREENS.RESOURCES_CATEGORY_LIST,
      //   title: messages.ResourceCategories,
      //   description: messages.resCatDesc,
      // },
      // {
      //   route: 'SetupOnlineBooking',
      //   title: messages.OnlineBooking,
      //   description: messages.onlineDesc,
      // },
      {
        route: SCREENS.CARD_PROCESSING,
        title: messages.CardProcessing,
        description: messages.cardDesc,
      },
      // {
      //   route: 'SetupClientMessages',
      //   title: messages.ClientMessages,
      //   description: messages.messagesDesc,
      // },
      // {
      //   route: 'SetupBillingActivity',
      //   title: messages.BillingActivity,
      //   description: messages.billActivityDesc,
      // },
      // {
      //   route: 'SetupBillingDetails',
      //   title: messages.BillingDetails,
      //   description: messages.billDetailsDesc,
      // },
      {
        route: SCREENS.WALLET,
        title: messages.Wallet,
        description: messages.walletDesc,
      },
      {
        route: SCREENS.STAFF_SETUP_APP_SYNC,
        title: messages.SyncContacts,
        description: messages.SyncContactsDesc,
      },
      // {
      //   route: 'SetupTopup',
      //   title: messages.TopUpCredits,
      //   description: messages.topUpDesc,
      // },
    ],
  },
  // {
  //   title: messages.PointSale,
  //   data: [
  //     {
  //       route: 'InvoiceTemplate',
  //       title: messages.InvoiceTemplate,
  //       description: messages.templateDesc,
  //     },
  //     {
  //       route: 'InvoiceSequencing',
  //       title: messages.InvoiceSquencing,
  //       description: messages.seqDesc,
  //     },
  //     {
  //       route: 'Taxes',
  //       title: messages.Taxes,
  //       description: messages.taxesDesc,
  //     },
  //     {
  //       route: 'PaymentTypes',
  //       title: messages.PaymentTypes,
  //       description: messages.paymentDesc,
  //     },
  //     {
  //       route: 'MerchantAccount',
  //       title: messages.MerchantAccount,
  //       description: messages.merchantDesc,
  //     },
  //     {
  //       route: 'DiscountTypes',
  //       title: messages.DiscountTypes,
  //       description: messages.discountDesc,
  //     },
  //     {
  //       route: 'SalesSettings',
  //       title: messages.SalesSettings,
  //       description: messages.salesDesc,
  //     },
  //   ],
  // },
  // {
  //   title: messages.ClientSettings,
  //   data: [
  //     {
  //       route: 'ReferralSources',
  //       title: messages.ReferralSources,
  //       description: messages.refDesc,
  //     },
  //     {
  //       route: 'SetupMarketing',
  //       title: messages.ClientNotificationsEmail,
  //       description: messages.notifDesc,
  //     },
  //     {
  //       route: 'SetupMarketingSMS',
  //       title: messages.ClientNotificationsSMS,
  //       description: messages.notifDesc,
  //     },
  //     {
  //       route: 'CancellationReasons',
  //       title: messages.CancellationReasons,
  //       description: messages.cancelDesc,
  //     },
  //   ],
  // },

  {
    title: messages.AppSettings,
    data: [
      // {
      //   route: 'StaffSetupAppLanguage',
      //   title: messages.Language,
      //   description: messages.langDesc,
      // },

      {
        route: 'Share',
        title: messages.Share,
        description: messages.shareDesc,
      },
      {
        route: SCREENS.SALON_WORK_TIME,
        title: messages.openHours,
        description: messages.openHoursDesc,
      },
    ],
  },
];
