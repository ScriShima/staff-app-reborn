/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.public.logIn';

const messages = {
  send: {
    scope: `${scope}.send`,
    options: {
      defaultValue: 'Send',
    },
  },
  purchase: {
    scope: `${scope}.purchase`,
    options: {
      defaultValue: 'Purchase',
    },
  },
  cancel: {
    scope: `${scope}.cancel`,
    options: {
      defaultValue: 'Cancel',
    },
  },
};

export default messages;
