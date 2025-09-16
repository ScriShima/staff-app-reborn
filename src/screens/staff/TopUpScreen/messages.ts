/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup.Account.SetupTopup';

const messages = {
  automated: {
    scope: `${scope}.automated`,
    options: {
      defaultValue: 'Automated messages',
    },
  },
  viewMessage: {
    scope: `${scope}.viewMessage`,
    options: {
      defaultValue:
        'View and manage all automaed messages sent to your clients.',
    },
  },
  learMore: {
    scope: `${scope}.learMore`,
    options: {
      defaultValue: ' Learn more',
    },
  },
  textRemaining: {
    scope: `${scope}.textRemaining`,
    options: {
      defaultValue: 'Text messages remaining',
    },
  },
  topUp: {
    scope: `${scope}.topUp`,
    options: {
      defaultValue: 'Top-Up balance',
    },
  },
  ensureText: {
    scope: `${scope}.ensureText`,
    options: {
      defaultValue: 'Ensure your text messages send with automatic top-ups',
    },
  },
  ensureDescription: {
    scope: `${scope}.ensureDescription`,
    options: {
      defaultValue:
        'Enable automatic top-ups to prevent your balance from reaching zero,ensuring every message reaches your clients.',
    },
  },
  setUp: {
    scope: `${scope}.setUp`,
    options: {
      defaultValue: 'Set up',
    },
  },
  createCampaign: {
    scope: `${scope}.createCampaign`,
    options: {
      defaultValue: 'Create CAMPAIGN Now',
    },
  },
};

export default messages;
