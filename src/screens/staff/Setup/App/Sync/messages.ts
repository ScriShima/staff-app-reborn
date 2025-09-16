/*
 * StripePaymentModal Messages
 *
 * This contains all the text for the StripePaymentModal Screen.
 */

export const scope = 'app.screen.staff.setup.screens.app.sync';

const messages = {
  selectNever: {
    scope: `${scope}.selectNever`,
    options: {
      defaultValue: 'You selected "never ask again". Please enable permission from the system settings!',
    },
  },
  syncSett: {
    scope: `${scope}.syncSett`,
    options: {
      defaultValue: 'Sync Settings',
    },
  },
  calendar: {
    scope: `${scope}.calendar`,
    options: {
      defaultValue: 'Calendar sync',
    },
  },
  contact: {
    scope: `${scope}.contact`,
    options: {
      defaultValue: 'Contacts sync',
    },
  },
  caller: {
    scope: `${scope}.caller`,
    options: {
      defaultValue: 'Caller id',
    },
  },

};

export default messages;
