/*
 * StripePaymentModal Messages
 *
 * This contains all the text for the StripePaymentModal Screen.
 */

export const scope = 'app.screen.staff.setup.screens.app.refer.sms';

const messages = {
  validPhone: {
    scope: `${scope}.validPhone`,
    options: {
      defaultValue: 'Please enter a valid phone number',
    },
  },
  terms: {
    scope: `${scope}.terms`,
    options: {
      defaultValue: 'Please agree to the terms and conditions to proceed',
    },
  },
  smsSucces: {
    scope: `${scope}.smsSucces`,
    options: {
      defaultValue: 'SMS Message sent successfully',
    },
  },
  share: {
    scope: `${scope}.share`,
    options: {
      defaultValue: 'Share',
    },
  },
  shareLink: {
    scope: `${scope}.shareLink`,
    options: {
      defaultValue: 'Share the link:',
    },
  },
  initialValue: {
    scope: `${scope}.initialValue`,
    options: {
      defaultValue: `Clinic Software®.com is an Award Winning Most Innovative Software created to help companies with tools that Grow Sales, Save Time, Get Organized. \n
       .`,
    },
  },
  inviteFriend: {
    scope: `${scope}.inviteFriend`,
    options: {
      defaultValue:
        'Invite a friend to ClinicSoftware.com, and get a £100 gift card or credit for your next month"s subscription at your choice when they sign up for a plan.',
    },
  },
  reciptSMS: {
    scope: `${scope}.reciptSMS`,
    options: {
      defaultValue: 'Recipient SMS Number',
    },
  },
  mess: {
    scope: `${scope}.mess`,
    options: {
      defaultValue: 'Message',
    },
  },
  writeMess: {
    scope: `${scope}.writeMess`,
    options: {
      defaultValue: 'Write the message here',
    },
  },
  agreeTerms: {
    scope: `${scope}.agreeTerms`,
    options: {
      defaultValue: 'Agree with Terms and Conditions',
    },
  },
  send: {
    scope: `${scope}.send`,
    options: {
      defaultValue: 'Send',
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
