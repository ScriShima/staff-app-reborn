/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup.Account.SetupMarketing';

const messages = {
  marketingEmail: {
    scope: `${scope}.marketingEmail`,
    options: {
      defaultValue: 'Marketing - Email',
    },
  },
  withdrawMessage: {
    scope: `${scope}.withdrawMessage`,
    options: {
      defaultValue: 'Hi [NAME]. Your appointment is on [APPOINTMENT]. With [EMPLOYEE]. [SALON].',
    },
  },
  withdrawSubject: {
    scope: `${scope}.withdrawSubject`,
    options: {
      defaultValue: 'Hi [NAME]. Your appointment is on [APPOINTMENT]. With [EMPLOYEE]. [SALON].',
    },
  },
  refundMessage: {
    scope: `${scope}.refundMessage`,
    options: {
      defaultValue: 'You have been refunded £ {{receipt_balance_use}} to your CREDIT for Receipt No.{{receipt_nr}} at {{receipt_salon}}. Available credit: £ {{balance_value}}. Thank you.',
    },
  },
  refundSubject: {
    scope: `${scope}.refundSubject`,
    options: {
      defaultValue: 'You have been refunded £ {{receipt_balance_use}} to your CREDIT for Receipt No.{{receipt_nr}} at {{receipt_salon}}.',
    },
  },
  reminderEmail: {
    scope: `${scope}.reminderEmail`,
    options: {
      defaultValue: 'Hi [NAME]. Your appointment is on [APPOINTMENT]. With [EMPLOYEE]. [SALON].',
    },
  },
  bdSubject: {
    scope: `${scope}.bdSubject`,
    options: {
      defaultValue: 'Happy Birthday [NAME]!',
    },
  },
  clientEmailNotify: {
    scope: `${scope}.clientEmailNotify`,
    options: {
      defaultValue: 'Client account balance WITHDRAWAL Email notification',
    },
  },
  sendEmail: {
    scope: `${scope}.sendEmail`,
    options: {
      defaultValue: 'Send an email to the client when sums are withdrawn from the account balance.',
    },
  },
  clientNotifyTpl: {
    scope: `${scope}.clientNotifyTpl`,
    options: {
      defaultValue: 'Client account balance WITHDRAWAL notification message template (SMS and Email):',
    },
  },
  clientNotifyTplSubject: {
    scope: `${scope}.clientNotifyTplSubject`,
    options: {
      defaultValue: 'Client account balance WITHDRAWAL notification subject template:',
    },
  },
  clientRefundEmail: {
    scope: `${scope}.clientRefundEmail`,
    options: {
      defaultValue: 'Client account balance REFUND Email notification',
    },
  },
  sendEmailRefund: {
    scope: `${scope}.sendEmailRefund`,
    options: {
      defaultValue: 'Send an email to the client when sums are refunded to the account balance.',
    },
  },
  clientRefundTplMessage: {
    scope: `${scope}.clientRefundTplMessage`,
    options: {
      defaultValue: 'Client account balance REFUND notification message template (SMS and Email):',
    },
  },
  clientBalanceNotify: {
    scope: `${scope}.clientBalanceNotify`,
    options: {
      defaultValue: 'Client account balance REFUND notification subject template:',
    },
  },
  resetReminder: {
    scope: `${scope}.resetReminder`,
    options: {
      defaultValue: 'Reset Reminders on move',
    },
  },
  appointmentMoved: {
    scope: `${scope}.appointmentMoved`,
    options: {
      defaultValue: 'When an appointment is moved, send another reminder under the bellow criteria even if a reminder has been sent already.',
    },
  },
  emailAppRemainder: {
    scope: `${scope}.emailAppRemainder`,
    options: {
      defaultValue: 'Client Email Appointment Reminder Enabled',
    },
  },
  appReminderEmailInterval: {
    scope: `${scope}.appReminderEmailInterval`,
    options: {
      defaultValue: 'Send an appointment reminder to the client by Email at the interval specified in the "Days Before Appointment" field.',
    },
  },
  clientEmailAppRemTime: {
    scope: `${scope}.clientEmailAppRemTime`,
    options: {
      defaultValue: 'Client Email Appointment Reminder Time',
    },
  },
  clientEmailAppRemMes: {
    scope: `${scope}.clientEmailAppRemMes`,
    options: {
      defaultValue: 'Client Email Appointment Reminder Message:',
    },
  },
  clientAppRemEmailHeader: {
    scope: `${scope}.clientAppRemEmailHeader`,
    options: {
      defaultValue: 'Client Appointment Reminder Email Header - From Email:',
    },
  },
  clientAppRemNameHeader: {
    scope: `${scope}.clientAppRemEmailHeader`,
    options: {
      defaultValue: 'Client Appointment Reminder Email Header - From Name:',
    },
  },
  clientEmailAppRemDay: {
    scope: `${scope}.clientEmailAppRemDay`,
    options: {
      defaultValue: 'Client Email Appointment Reminder - Days Before Notification',
    },
  },
  clientEmailAppFeed: {
    scope: `${scope}.clientEmailAppFeed`,
    options: {
      defaultValue: 'Client Email Appointment Feedback Enabled',
    },
  },
  sendAppFeed: {
    scope: `${scope}.sendAppFeed`,
    options: {
      defaultValue: 'Send an appointment feedback request to the client by Email at the time specified below.',
    },
  },
  clientEmailAppFeedTime: {
    scope: `${scope}.clientEmailAppFeedTime`,
    options: {
      defaultValue: 'Client Email Appointment Feedback Time',
    },
  },
  clientEmailBdNof: {
    scope: `${scope}.clientEmailBdNof`,
    options: {
      defaultValue: 'Client Email Birthday Notification Enabled',
    },
  },
  clientEmailBdNofTime: {
    scope: `${scope}.clientEmailBdNofTime`,
    options: {
      defaultValue: 'Client Email Birthday Notification Time',
    },
  },
  clientBdNofMess: {
    scope: `${scope}.clientBdNofMess`,
    options: {
      defaultValue: 'Client Birthday Notification Message (SMS and Email):',
    },
  },
  clientBdNofEmailSub: {
    scope: `${scope}.clientBdNofEmailSub`,
    options: {
      defaultValue: 'Client Birthday Notification Email Subject ',
    },
  },
  clientBdNofEmailHead: {
    scope: `${scope}.clientBdNofEmailHead`,
    options: {
      defaultValue: 'Client Birthday Notification Email Header - From Email ',
    },
  },
  clientBdNofEmailHeadName: {
    scope: `${scope}.clientBdNofEmailHeadName`,
    options: {
      defaultValue: 'Client Birthday Notification Email Header - From Name ',
    },
  },
  clientBdDayNof: {
    scope: `${scope}.clientBdDayNof`,
    options: {
      defaultValue: 'Client Birthday - Days Before Notification ',
    },
  },
  emailStaffToday: {
    scope: `${scope}.emailStaffToday`,
    options: {
      defaultValue: 'Email staff today"s appointments enabled',
    },
  },
  emialstaffTodayApp: {
    scope: `${scope}.emialstaffTodayApp`,
    options: {
      defaultValue: 'Email staff today"s appointments - Time',
    },
  },
  emailStaffAppNextDay: {
    scope: `${scope}.emailStaffAppNextDay`,
    options: {
      defaultValue: 'Email staff appointments for the next day enabled',
    },
  },
  emailStaffAppTime: {
    scope: `${scope}.emailStaffAppTime`,
    options: {
      defaultValue: 'Email staff appointments for the next day - Time',
    },
  },
  emailStaffAppAdditionalEmail: {
    scope: `${scope}.emailStaffAppAdditionalEmail`,
    options: {
      defaultValue: 'Email staff appointments - Additional Email Address ',
    },
  },
  daybookStaffEmailNof: {
    scope: `${scope}.daybookStaffEmailNof`,
    options: {
      defaultValue: 'DayBook Staff Email Notification: New Appointment',
    },
  },
  daybookStaffEmailNofApp: {
    scope: `${scope}.daybookStaffEmailNofApp`,
    options: {
      defaultValue: 'DayBook Staff Email Notification: Appointment Treatments List Changed',
    },
  },
  daybookStaffEmailNofAppDuration: {
    scope: `${scope}.daybookStaffEmailNofAppDuration`,
    options: {
      defaultValue: 'DayBook Staff Email Notification: Appointment Duration Changed',
    },
  },
  daybookStaffEmailNofAppRescheduled: {
    scope: `${scope}.daybookStaffEmailNofAppRescheduled`,
    options: {
      defaultValue: 'DayBook Staff Email Notification: Appointment Rescheduled ',
    },
  },
  daybookStaffEmailNofAppCanceled: {
    scope: `${scope}.daybookStaffEmailNofAppCanceled`,
    options: {
      defaultValue: 'DayBook Staff Email Notification: Appointment Cancelled',
    },
  },
  daybookStaffEmailNofClientArrived: {
    scope: `${scope}.daybookStaffEmailNofClientArrived`,
    options: {
      defaultValue: 'DayBook Staff Email Notification: Client Arrived',
    },
  },
  daybookClientEmailNofNewApp: {
    scope: `${scope}.daybookClientEmailNofNewApp`,
    options: {
      defaultValue: 'DayBook Client Email Notification: New Appointment',
    },
  },
  daybookClientEmailNofAppRescheduled: {
    scope: `${scope}.daybookClientEmailNofAppRescheduled`,
    options: {
      defaultValue: 'DayBook Client Email Notification: Appointment Rescheduled',
    },
  },
  daybookClientEmailNofAppCancelled: {
    scope: `${scope}.daybookClientEmailNofAppCancelled`,
    options: {
      defaultValue: 'DayBook Client Email Notification: Appointment Cancelled',
    },
  },
  marketingEmailMonthNofCRON: {
    scope: `${scope}.marketingEmailMonthNofCRON`,
    options: {
      defaultValue: 'Marketing Email Monthly Treatments Notification - Global CRON Enabled',
    },
  },
  marketingEmailMonthNofTime: {
    scope: `${scope}.marketingEmailMonthNofTime`,
    options: {
      defaultValue: 'Marketing Email Monthly Treatments Notification Time ',
    },
  },
  marketingEmailMonthNofCronProducts: {
    scope: `${scope}.marketingEmailMonthNofCronProducts`,
    options: {
      defaultValue: 'Marketing Email Monthly Products Notification - Global CRON Enabled',
    },
  },
  marketingEmailMonthProductsNofTime: {
    scope: `${scope}.marketingEmailMonthProductsNofTime`,
    options: {
      defaultValue: 'Marketing Email Monthly Products Notification Time',
    },
  },
  cronEn: {
    scope: `${scope}.cronEn`,
    options: {
      defaultValue: 'Xero CRON Enabled',
    },
  },
  cronTime: {
    scope: `${scope}.cronTime`,
    options: {
      defaultValue: 'Xero CRON Time',
    },
  },
  goCardlessFailedPay: {
    scope: `${scope}.goCardlessFailedPay`,
    options: {
      defaultValue: 'GoCardless Failed Payments Retry CRON Enabled',
    },
  },
  goCardlessFailedPayCronTime: {
    scope: `${scope}.goCardlessFailedPayCronTime`,
    options: {
      defaultValue: 'GoCardless Failed Payments Retry CRON Time',
    },
  },
  taskReminderCronEn: {
    scope: `${scope}.taskReminderCronEn`,
    options: {
      defaultValue: 'Tasks Reminders CRON Enabled ',
    },
  },
  marketingAutoCronEn: {
    scope: `${scope}.marketingAutoCronEn`,
    options: {
      defaultValue: 'Marketing Automations CRON Enabled',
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
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  

};

export default messages;
