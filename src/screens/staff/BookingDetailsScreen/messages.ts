/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.bookingDetails';

const messages = {
  appointmentDetails: {
    scope: `${scope}.appointmentDetails`,
    options: {
      defaultValue: 'Appointment Details',
    },
  },
  appointmentHistory: {
    scope: `${scope}.appointmentHistory`,
    options: {
      defaultValue: 'Appointment History',
    },
  },
  noEmailFound: {
    scope: `${scope}.noEmailFound`,
    options: {
      defaultValue: 'No Email Found',
    },
  },
  editApp: {
    scope: `${scope}.editApp`,
    options: {
      defaultValue: 'Edit Appointment',
    },
  },
  rescheduleApp: {
    scope: `${scope}.rescheduleApp`,
    options: {
      defaultValue: 'Reschedule Appointment',
    },
  },
  cancelApp: {
    scope: `${scope}.cancelApp`,
    options: {
      defaultValue: 'Cancel Appointment',
    },
  },
  close: {
    scope: `${scope}.close`,
    options: {
      defaultValue: 'Close',
    },
  },
  moreOptions: {
    scope: `${scope}.moreOptions`,
    options: {
      defaultValue: 'More Options',
    },
  },
  checkout: {
    scope: `${scope}.checkout`,
    options: {
      defaultValue: 'Checkout',
    },
  },

  reminderMins: {
    scope: `${scope}.reminderMins`,
    options: {
      defaultValue: '30 minutes before',
    },
  },

  datesBooked: {
    scope: `${scope}.datesBooked`,
    options: {
      defaultValue:
        'Selected dates are already booked. Please choose new dates.',
    },
  },
  timeBooked: {
    scope: `${scope}.timeBooked`,
    options: {
      defaultValue:
        'This time is already booked. Please choose a different time.',
    },
  },
  appAdded: {
    scope: `${scope}.appAdded`,
    options: {
      defaultValue: 'Appointment Successfully Added.',
    },
  },
  blockedAdded: {
    scope: `${scope}.blockedAdded`,
    options: {
      defaultValue: 'Blocked Time Successfully Added.',
    },
  },
  missingInput: {
    scope: `${scope}.missingInput`,
    options: {
      defaultValue:
        'Some inputs are missing. Make sure a user and service is selected.',
    },
  },
  outsideShift: {
    scope: `${scope}.outsideShift`,
    options: {
      defaultValue:
        'Chosen time is outside shift time. Please choose a different time.',
    },
  },
  endTime: {
    scope: `${scope}.endTime`,
    options: {
      defaultValue: 'Please choose an end time after the start time.',
    },
  },
  appDuration: {
    scope: `${scope}.appDuration`,
    options: {
      defaultValue: 'Appointment duration is smaller than ',
    },
  },
  appDuration2: {
    scope: `${scope}.appDuration2`,
    options: {
      defaultValue: ' minutes. Please choose a different duration.',
    },
  },
  newApp: {
    scope: `${scope}.newApp`,
    options: {
      defaultValue: 'New Appointment',
    },
  },
  replaceClient: {
    scope: `${scope}.replaceClient`,
    options: {
      defaultValue: 'Replace client',
    },
  },
  selectClient: {
    scope: `${scope}.selectClient`,
    options: {
      defaultValue: 'Select Client',
    },
  },
  date: {
    scope: `${scope}.date`,
    options: {
      defaultValue: 'Date: ',
    },
  },
  startTime: {
    scope: `${scope}.startTime`,
    options: {
      defaultValue: 'Start Time: ',
    },
  },
  duration: {
    scope: `${scope}.duration`,
    options: {
      defaultValue: 'Duration: ',
    },
  },
  mins: {
    scope: `${scope}.mins`,
    options: {
      defaultValue: 'minutes',
    },
  },
  addService: {
    scope: `${scope}.addService`,
    options: {
      defaultValue: 'Add service',
    },
  },
  selectService: {
    scope: `${scope}.selectService`,
    options: {
      defaultValue: 'Select a service',
    },
  },
  reminder: {
    scope: `${scope}.reminder`,
    options: {
      defaultValue: 'Reminder',
    },
  },
  notes: {
    scope: `${scope}.notes`,
    options: {
      defaultValue: 'Notes',
    },
  },
  timeBookedModal: {
    scope: `${scope}.timeBookedModal`,
    options: {
      defaultValue: 'Time is already booked.',
    },
  },
  nextTimeModal: {
    scope: `${scope}.nextTimeModal`,
    options: {
      defaultValue: 'The next available time is ',
    },
  },
  nextTimeModal2: {
    scope: `${scope}.nextTimeModal2`,
    options: {
      defaultValue: '. Would you like to set the Start Time to it?',
    },
  },
  yes: {
    scope: `${scope}.yes`,
    options: {
      defaultValue: 'Yes',
    },
  },
  no: {
    scope: `${scope}.no`,
    options: {
      defaultValue: 'No',
    },
  },
  addAppConfirm: {
    scope: `${scope}.addAppConfirm`,
    options: {
      defaultValue: 'Adding a new appointment',
    },
  },
  confirm: {
    scope: `${scope}.confirm`,
    options: {
      defaultValue: 'Are you sure?',
    },
  },
  save: {
    scope: `${scope}.save`,
    options: {
      defaultValue: 'Save',
    },
  },
  cancel: {
    scope: `${scope}.cancel`,
    options: {
      defaultValue: 'Cancel',
    },
  },

  pay: {
    scope: `${scope}.pay`,
    options: {
      defaultValue: 'Pay',
    },
  },
  paid: {
    scope: `${scope}.paid`,
    options: {
      defaultValue: 'Paid',
    },
  },
  cancelled: {
    scope: `${scope}.cancelled`,
    options: {
      defaultValue: 'Cancelled',
    },
  },
  cancelSucc: {
    scope: `${scope}.cancelSucc`,
    options: {
      defaultValue: 'Cancellation successful.',
    },
  },
  cancelFail: {
    scope: `${scope}.cancelFail`,
    options: {
      defaultValue: 'Failed to cancel appointment',
    },
  },
  cancelFee: {
    scope: `${scope}.cancelFee`,
    options: {
      defaultValue: 'Select Cancellation Fee',
    },
  },
  hours: {
    scope: `${scope}.hours`,
    options: {
      defaultValue: 'Hours',
    },
  },
  editSucc: {
    scope: `${scope}.editSucc`,
    options: {
      defaultValue: 'Appointment Successfully Edited.',
    },
  },
  reminderSubject: {
    scope: `${scope}.reminderSubject`,
    options: {
      defaultValue: 'Appointment reminder',
    },
  },
  reminderBody: {
    scope: `${scope}.reminderBody`,
    options: {
      defaultValue: 'This is a reminder for your appointment on ',
    },
  },
  reminderBody2: {
    scope: `${scope}.reminderBody2`,
    options: {
      defaultValue: ', at ',
    },
  },
  reminderBody3: {
    scope: `${scope}.reminderBody3`,
    options: {
      defaultValue: ', with ',
    },
  },
  msgSent: {
    scope: `${scope}.msgSent`,
    options: {
      defaultValue: 'Message sent.',
    },
  },
  appDetails: {
    scope: `${scope}.appDetails`,
    options: {
      defaultValue: 'Appointment Details',
    },
  },
  sendRem: {
    scope: `${scope}.sendRem`,
    options: {
      defaultValue: 'Send Instant Confirmation',
    },
  },
  remSent: {
    scope: `${scope}.remSent`,
    options: {
      defaultValue: 'Instant Confirmation Sent',
    },
  },
  moreOps: {
    scope: `${scope}.moreOps`,
    options: {
      defaultValue: 'MORE OPTIONS',
    },
  },

  reminderDueTime: {
    scope: `${scope}.reminderDueTime`,
    options: {
      defaultValue: 'Appointment due time',
    },
  },
  reminder10Min: {
    scope: `${scope}.reminder10Min`,
    options: {
      defaultValue: '10 minutes before',
    },
  },
  reminder30Min: {
    scope: `${scope}.reminder30Min`,
    options: {
      defaultValue: '30 minutes before',
    },
  },
  reminder1Hr: {
    scope: `${scope}.reminder1Hr`,
    options: {
      defaultValue: '1 hour before',
    },
  },
  reminder1Day: {
    scope: `${scope}.reminder1Day`,
    options: {
      defaultValue: '1 day before',
    },
  },
  none: {
    scope: `${scope}.none`,
    options: {
      defaultValue: 'None',
    },
  },
  custom: {
    scope: `${scope}.custom`,
    options: {
      defaultValue: 'Custom',
    },
  },
  searchClient: {
    scope: `${scope}.searchClient`,
    options: {
      defaultValue: 'Search by phone, email, name',
    },
  },
  services: {
    scope: `${scope}.services`,
    options: {
      defaultValue: 'Services',
    },
  },
  searchService: {
    scope: `${scope}.searchService`,
    options: {
      defaultValue: 'Search service by name',
    },
  },
  confirmEdit: {
    scope: `${scope}.confirmEdit`,
    options: {
      defaultValue: 'Editing the appointment',
    },
  },
  confirmCancel: {
    scope: `${scope}.confirmCancel`,
    options: {
      defaultValue: 'Cancel the appointment',
    },
  },
  confirmResch: {
    scope: `${scope}.confirmResch`,
    options: {
      defaultValue: 'Rescheduling appointment',
    },
  },
  confirmBlocked: {
    scope: `${scope}.confirmBlocked`,
    options: {
      defaultValue: 'Adding a new blocked time',
    },
  },
  selectPayment: {
    scope: `${scope}.selectPayment`,
    options: {
      defaultValue: 'Select your payment method',
    },
  },
  creditDebit: {
    scope: `${scope}.creditDebit`,
    options: {
      defaultValue: 'Credit / Debit Card',
    },
  },
  addCreditDebit: {
    scope: `${scope}.addCreditDebit`,
    options: {
      defaultValue: 'Add Credit / Debit Card',
    },
  },
  cardNr: {
    scope: `${scope}.cardNr`,
    options: {
      defaultValue: 'CARD NUMBER',
    },
  },
  holderName: {
    scope: `${scope}.holderName`,
    options: {
      defaultValue: 'CARD HOLDER NAME',
    },
  },
  addCard: {
    scope: `${scope}.addCard`,
    options: {
      defaultValue: 'Add Card',
    },
  },
  internetMissing: {
    scope: `${scope}.internetMissing`,
    options: {
      defaultValue: 'Internet Banking View, missing fields..',
    },
  },
  voucher: {
    scope: `${scope}.voucher`,
    options: {
      defaultValue: 'Insert Voucher Code',
    },
  },
  afterStart: {
    scope: `${scope}.afterStart`,
    options: {
      defaultValue: 'Please enter a time after the appointment starting time.',
    },
  },
  durationSmall: {
    scope: `${scope}.durationSmall`,
    options: {
      defaultValue:
        'Appointment duration is too small. Please choose a different time.',
    },
  },
  newBlocked: {
    scope: `${scope}.newBlocked`,
    options: {
      defaultValue: 'New Blocked Time',
    },
  },
  title: {
    scope: `${scope}.title`,
    options: {
      defaultValue: 'Title',
    },
  },
};

export default messages;
