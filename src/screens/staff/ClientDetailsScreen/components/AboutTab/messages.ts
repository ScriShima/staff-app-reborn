/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.contacts.details';

const messages = {
  Male: {
    scope: `${scope}.Male`,
    options: {
      defaultValue: 'Male',
    },
  },
  Female: {
    scope: `${scope}.Female`,
    options: {
      defaultValue: 'Female',
    },
  },
  Unknown: {
    scope: `${scope}.Unknown`,
    options: {
      defaultValue: 'Unknown',
    },
  },
  About: {
    scope: `${scope}.About`,
    options: {
      defaultValue: 'About',
    },
  },
  Bookings: {
    scope: `${scope}.Bookings`,
    options: {
      defaultValue: 'Bookings',
    },
  },
  Activity: {
    scope: `${scope}.Activity`,
    options: {
      defaultValue: 'Activity',
    },
  },
  Invoices: {
    scope: `${scope}.Invoices`,
    options: {
      defaultValue: 'Invoices',
    },
  },
  Forms: {
    scope: `${scope}.Forms`,
    options: {
      defaultValue: 'Forms',
    },
  },

  Edit: {
    scope: `${scope}.Edit`,
    options: {
      defaultValue: 'Edit Profile',
    },
  },

  // Activity
  noActivityHistory: {
    scope: `${scope}.noActivityHistory`,
    options: {
      defaultValue: 'No Activity History',
    },
  },
  Filters: {
    scope: `${scope}.Filters`,
    options: {
      defaultValue: 'Filters',
    },
  },
  All: {
    scope: `${scope}.All`,
    options: {
      defaultValue: 'All',
    },
  },
  None: {
    scope: `${scope}.None`,
    options: {
      defaultValue: 'None',
    },
  },
  Apply: {
    scope: `${scope}.Apply`,
    options: {
      defaultValue: 'Apply',
    },
  },

  booked: {
    scope: `${scope}.booked`,
    options: {
      defaultValue: 'Booked Appointment',
    },
  },
  resized: {
    scope: `${scope}.resized`,
    options: {
      defaultValue: 'Resized Appointment',
    },
  },
  onlineAct: {
    scope: `${scope}.onlineAct`,
    options: {
      defaultValue: 'Online Activity',
    },
  },
  rescheduled: {
    scope: `${scope}.rescheduled`,
    options: {
      defaultValue: 'Rescheduled Appointment',
    },
  },
  changed: {
    scope: `${scope}.changed`,
    options: {
      defaultValue: 'Changed Appointment Status',
    },
  },
  cancel: {
    scope: `${scope}.cancel`,
    options: {
      defaultValue: 'Cancelled Appointment',
    },
  },
  issued: {
    scope: `${scope}.issued`,
    options: {
      defaultValue: 'Issued Receipt',
    },
  },
  clinicNote: {
    scope: `${scope}.clinicNote`,
    options: {
      defaultValue: 'Added Clinic Note',
    },
  },
  consent: {
    scope: `${scope}.consent`,
    options: {
      defaultValue: 'Signed Consent Form',
    },
  },
  ordered: {
    scope: `${scope}.ordered`,
    options: {
      defaultValue: 'Ordered New Course',
    },
  },
  sentEmail: {
    scope: `${scope}.sentEmail`,
    options: {
      defaultValue: 'Sent email',
    },
  },
  recEmail: {
    scope: `${scope}.recEmail`,
    options: {
      defaultValue: 'Received Email',
    },
  },
  sentSMS: {
    scope: `${scope}.sentSMS`,
    options: {
      defaultValue: 'Sent SMS',
    },
  },
  recSMS: {
    scope: `${scope}.recSMS`,
    options: {
      defaultValue: 'Received SMS',
    },
  },
  bodyComp: {
    scope: `${scope}.bodyComp`,
    options: {
      defaultValue: 'Added Body Composition Record',
    },
  },
  bodyTreatment: {
    scope: `${scope}.bodyTreatment`,
    options: {
      defaultValue: 'Added Body Treatment Record',
    },
  },
  deposited: {
    scope: `${scope}.deposited`,
    options: {
      defaultValue: 'Deposited Into Balance',
    },
  },
  withdrawn: {
    scope: `${scope}.withdrawn`,
    options: {
      defaultValue: 'Withdrawn From Balance',
    },
  },
  createdMandate: {
    scope: `${scope}.createdMandate`,
    options: {
      defaultValue: 'Created direct debit mandate',
    },
  },
  cancelledMandate: {
    scope: `${scope}.cancelledMandate`,
    options: {
      defaultValue: 'Cancelled direct debit mandate',
    },
  },
  deletedMandate: {
    scope: `${scope}.deletedMandate`,
    options: {
      defaultValue: 'Deleted direct debit mandate',
    },
  },
  addedPayment: {
    scope: `${scope}.addedPayment`,
    options: {
      defaultValue: 'Added direct debit payment',
    },
  },

  // Bookings
  noHistory: {
    scope: `${scope}.noHistory`,
    options: {
      defaultValue: 'No Bookings History',
    },
  },
  noBookingsDesc: {
    scope: `${scope}.noBookingsDesc`,
    options: {
      defaultValue:
        'Use the checkout feature to create a new sale for this client',
    },
  },

  // Forms
  noForms: {
    scope: `${scope}.noForms`,
    options: {
      defaultValue: 'No Forms found',
    },
  },

  // GDPR
  emailPrefs: {
    scope: `${scope}.emailPrefs`,
    options: {
      defaultValue: 'Email Notifications Preferences',
    },
  },
  smsPrefs: {
    scope: `${scope}.smsPrefs`,
    options: {
      defaultValue: 'SMS Notifications Preferences',
    },
  },
  extStorage: {
    scope: `${scope}.extStorage`,
    options: {
      defaultValue: 'External storage permission',
    },
  },
  extStorageDesc: {
    scope: `${scope}.extStorageDesc`,
    options: {
      defaultValue:
        'The app needs access to your external storage so it can save the form to your device.',
    },
  },
  rejectedPermission: {
    scope: `${scope}.rejectedPermission`,
    options: {
      defaultValue: "Can't open form! App doesn't have permission!",
    },
  },

  Accept: {
    scope: `${scope}.Accept`,
    options: {
      defaultValue: 'Accept',
    },
  },
  Deny: {
    scope: `${scope}.Deny`,
    options: {
      defaultValue: 'Deny',
    },
  },
  later: {
    scope: `${scope}.later`,
    options: {
      defaultValue: 'Ask me later',
    },
  },

  // Info
  Phone: {
    scope: `${scope}.Phone`,
    options: {
      defaultValue: 'Phone',
    },
  },
  Email: {
    scope: `${scope}.Email`,
    options: {
      defaultValue: 'Email',
    },
  },
  Gender: {
    scope: `${scope}.Gender`,
    options: {
      defaultValue: 'Gender',
    },
  },
  TotalSales: {
    scope: `${scope}.TotalSales`,
    options: {
      defaultValue: 'Total Sales',
    },
  },
  Outstanding: {
    scope: `${scope}.Outstanding`,
    options: {
      defaultValue: 'Outstanding',
    },
  },
  Balance: {
    scope: `${scope}.Balance`,
    options: {
      defaultValue: 'Balance',
    },
  },
  AllBookings: {
    scope: `${scope}.AllBookings`,
    options: {
      defaultValue: 'All bookings',
    },
  },
  Booked: {
    scope: `${scope}.Booked`,
    options: {
      defaultValue: 'Booked',
    },
  },
  Paid: {
    scope: `${scope}.Paid`,
    options: {
      defaultValue: 'Paid',
    },
  },
  Cancelled: {
    scope: `${scope}.Cancelled`,
    options: {
      defaultValue: 'Cancelled',
    },
  },
  Notes: {
    scope: `${scope}.Notes`,
    options: {
      defaultValue: 'Notes',
    },
  },

  // Invoice
  noInvoiceHistory: {
    scope: `${scope}.noInvoiceHistory`,
    options: {
      defaultValue: 'No Invoice History',
    },
  },
  InvoiceItems: {
    scope: `${scope}.InvoiceItems`,
    options: {
      defaultValue: 'Invoice Items',
    },
  },
  Qty: {
    scope: `${scope}.Qty`,
    options: {
      defaultValue: 'Qty',
    },
  },
};

export default messages;
