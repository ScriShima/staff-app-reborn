/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.consentForms.list';

const messages = {
  formSigned: {
    scope: `${scope}.formSigned`,
    options: {
      defaultValue: 'Succesfully login!',
    },
  },
  header: {
    scope: `${scope}.header`,
    options: {
      defaultValue: 'Consent forms',
    },
  },
  search: {
    scope: `${scope}.search`,
    options: {
      defaultValue: 'Search by phone, email, name',
    },
  },
  sign: {
    scope: `${scope}.sign`,
    options: {
      defaultValue: 'Sign',
    },
  },
  rejuvenation: {
    scope: `${scope}.rejuvenation`,
    options: {
      defaultValue: 'Rejuvenation',
    },
  },
  share: {
    scope: `${scope}.share`,
    options: {
      defaultValue: 'Share',
    },
  },
  shareTitle: {
    scope: `${scope}.shareTitle`,
    options: {
      defaultValue: 'Share Consent Form',
    },
  },
  shareMsg: {
    scope: `${scope}.shareMsg`,
    options: {
      defaultValue: 'Consent Form Link:',
    },
  },
};

export default messages;
