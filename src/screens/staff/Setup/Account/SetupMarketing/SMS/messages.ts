/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup.Account.SetupMarketing';

const messages = {
   marketingSMS: {
     scope: `${scope}.marketingSMS`,
     options: {
       defaultValue: 'Marketing - SMS',
     },
   },
   nofMess: {
     scope: `${scope}.nofMess`,
     options: {
       defaultValue: 'Hi [NAME]. Your appointment is on [APPOINTMENT]. With [EMPLOYEE]. [SALON].',
     },
   },
   nofSubject: {
     scope: `${scope}.nofSubject`,
     options: {
       defaultValue: 'Hi [NAME]. Your appointment is on [APPOINTMENT]. With [EMPLOYEE]. [SALON].',
     },
   },
   nofRefMess: {
     scope: `${scope}.nofRefMess`,
     options: {
       defaultValue: 'You have been refunded £ {{receipt_balance_use}} to your CREDIT for Receipt No.{{receipt_nr}} at {{receipt_salon}}. Available credit: £ {{balance_value}}. Thank you.',
     },
   },
   nofRefSubject: {
     scope: `${scope}.nofRefSubject`,
     options: {
       defaultValue: 'You have been refunded £ {{receipt_balance_use}} to your CREDIT for Receipt No.{{receipt_nr}} at {{receipt_salon}}.',
     },
   },
   smsRemMess: {
     scope: `${scope}.smsRemMess`,
     options: {
       defaultValue: 'Hi [NAME]. Your appointment is on [APPOINTMENT]. With [EMPLOYEE]. [SALON].',
     },
   },
   bookingMess: {
     scope: `${scope}.bookingMess`,
     options: {
       defaultValue: 'Hey {{client_name}}, I"ve booked you in with {{staff_nickname}} at {{location_name}} on {{date}} at {{time}}.',
     },
   },
   feedbackMess: {
     scope: `${scope}.feedbackMess`,
     options: {
       defaultValue: 'It was great seeing you today at {{location_name}}. If you have a minute, let us know how we did by clicking this link: {{feedback_url}}. We appreciate your feedback!',
     },
   },
   daybookNewMsg: {
     scope: `${scope}.daybookNewMsg`,
     options: {
       defaultValue: '[DEMO] Hi {{client_name}}. Your appointment is on {{date}} {{time}}. With {{staff_nickname}}. {{location_name}}. Please reply with YES to confirm or NO to cancel the appointment.',
     },
   },
   daybookResMsg: {
     scope: `${scope}.daybookResMsg`,
     options: {
       defaultValue: 'Your appointment from {{from_date}} {{from_time}} was rescheduled to {{to_date}} {{to_time}}. With {{to_staff_nickname}}. {{to_location_name}}.',
     },
   },
   daybookCancelMsg: {
     scope: `${scope}.daybookCancelMsg`,
     options: {
       defaultValue: 'Your appointment from {{date}} {{time}}. With {{staff_nickname}}. {{location_name}} has been cancelled.',
     },
   },
   clientAccBalanceSmsNof: {
     scope: `${scope}.clientAccBalanceSmsNof`,
     options: {
       defaultValue: 'Client account balance WITHDRAWAL SMS notification',
     },
   },
   sentTextSms: {
     scope: `${scope}.sentTextSms`,
     options: {
       defaultValue: 'Send a text message to the client when sums are withdrawn from the account balance.',
     },
   },
   clientAccBalanceNofTpl: {
     scope: `${scope}.clientAccBalanceNofTpl`,
     options: {
       defaultValue: 'Client account balance WITHDRAWAL notification message template (SMS and Email):',
     },
   },
   clientAccBalanceSubTpl: {
     scope: `${scope}.clientAccBalanceSubTpl`,
     options: {
       defaultValue: 'Client account balance WITHDRAWAL notification subject template:',
     },
   },
   clientAccBalanceRefundSms: {
     scope: `${scope}.clientAccBalanceRefundSms`,
     options: {
       defaultValue: 'Client account balance REFUND SMS notification',
     },
   },
   sendTextRe: {
     scope: `${scope}.sendTextRe`,
     options: {
       defaultValue: 'Send a text message to the client when sums are refnded to the account balance.',
     },
   },
   clientAccBalanceRefNofTplSMS: {
     scope: `${scope}.clientAccBalanceRefNofTplSMS`,
     options: {
       defaultValue: 'Client account balance REFUND notification message template (SMS and Email):',
     },
   },
   clientAccBalanceRefNofSubTpl: {
     scope: `${scope}.clientAccBalanceRefNofSubTpl`,
     options: {
       defaultValue: 'Client account balance REFUND notification subject template:',
     },
   },
   clientSMSAppRemEn: {
     scope: `${scope}.clientSMSAppRemEn`,
     options: {
       defaultValue: 'Client SMS Appointment Reminder Enabled',
     },
   },
   sendAppRemClien: {
     scope: `${scope}.sendAppRemClien`,
     options: {
       defaultValue: "Send an appointment reminder to the client by SMS at the interval specified in the 'Days Before Appointment' field.",
     },
   },
   clientSMSAppRemTime: {
     scope: `${scope}.clientSMSAppRemTime`,
     options: {
       defaultValue: 'Client SMS Appointment Reminder Time',
     },
   },
   clientSMSAppRemMess: {
     scope: `${scope}.clientSMSAppRemMess`,
     options: {
       defaultValue: 'Client SMS Appointment Reminder Message:',
     },
   },
   clientSMSAppRemDayBeforeNof: {
     scope: `${scope}.clientSMSAppRemDayBeforeNof`,
     options: {
       defaultValue: 'Client SMS Appointment Reminder - Days Before Notification',
     },
   },
   clientSMSAppNoShowEn: {
     scope: `${scope}.clientSMSAppNoShowEn`,
     options: {
       defaultValue: 'Client SMS Appointment No-show Notification Enabled',
     },
   },
   sendNoShowNof: {
     scope: `${scope}.sendNoShowNof`,
     options: {
       defaultValue: "Send a no-show notification to the client by SMS at the interval specified in the 'Days After Appointment' field.",
     },
   },
   clientSMSAppNoShowNofTime: {
     scope: `${scope}.clientSMSAppNoShowNofTime`,
     options: {
       defaultValue: 'Client SMS Appointment No-show Notification Time',
     },
   },
   clientSMSAppNoShowNofMess: {
     scope: `${scope}.clientSMSAppNoShowNofMess`,
     options: {
       defaultValue: 'Client SMS Appointment No-Show Notification - Message:',
     },
   },
   clientSMSAppNoShowNofDayAfterApp: {
     scope: `${scope}.clientSMSAppNoShowNofDayAfterApp`,
     options: {
       defaultValue: 'Client SMS Appointment No-Show Notification - Days After Appointment ',
     },
   },
   clientSMSAppNoShowNofHAfterApp: {
     scope: `${scope}.clientSMSAppNoShowNofHAfterApp`,
     options: {
       defaultValue: 'Client SMS Appointment No-Show Notification - Hours After Appointment ',
     },
   },
   willOverNoShowNof: {
     scope: `${scope}.willOverNoShowNof`,
     options: {
       defaultValue: 'Will override No-show Notification Time if configured.',
     },
   },
   clientSMSOnlineEn: {
     scope: `${scope}.clientSMSOnlineEn`,
     options: {
       defaultValue: 'Client SMS Online Booking Enabled',
     },
   },
   sendSMSConfImmApp: {
     scope: `${scope}.sendSMSConfImmApp`,
     options: {
       defaultValue: 'Send a SMS confirmation immediately after the appointment is       booked online.',
     },
   },
   clientSMSOnlineMess: {
     scope: `${scope}.clientSMSOnlineMess`,
     options: {
       defaultValue: 'Client SMS Online Booking Message',
     },
   },
   clientSMSAppFeedEn: {
     scope: `${scope}.clientSMSAppFeedEn`,
     options: {
       defaultValue: 'Client SMS Appointment Feedback Enabled',
     },
   },
   sendAppFeedReq: {
     scope: `${scope}.sendAppFeedReq`,
     options: {
       defaultValue: 'Send an appointment feedback request to the client by SMS at the time specified below.',
     },
   },
   clientSMSAppFeedTime: {
     scope: `${scope}.clientSMSAppFeedTime`,
     options: {
       defaultValue: 'Client SMS Appointment Feedback Time',
     },
   },
   clientSMSAppFeedMess: {
     scope: `${scope}.clientSMSAppFeedMess`,
     options: {
       defaultValue: 'Client SMS Appointment Feedback Message',
     },
   },
   clientSMSBdNofEn: {
     scope: `${scope}.clientSMSBdNofEn`,
     options: {
       defaultValue: 'Client SMS Birthday Notification Enabled',
     },
   },
   clientSMsBDNofTime: {
     scope: `${scope}.clientSMsBDNofTime`,
     options: {
       defaultValue: 'Client SMS Birthday Notification Time',
     },
   },
   clientBBNofStaffEn: {
     scope: `${scope}.clientBBNofStaffEn`,
     options: {
       defaultValue: 'Client Birthday - Staff Notifications Enabled',
     },
   },
   clietBdStaffNof: {
     scope: `${scope}.clietBdStaffNof`,
     options: {
       defaultValue: 'Client Birthday - Staff Notification Time',
     },
   },
   clientBdDayBefore: {
     scope: `${scope}.clientBdDayBefore`,
     options: {
       defaultValue: 'Client Birthday - Days Before Staff Notification',
     },
   },
   clientBdStaffNofEmail: {
     scope: `${scope}.clientBdStaffNofEmail`,
     options: {
       defaultValue: 'Client Birthday - Staff Notification Email ',
     },
   },
   dailySMSReciptsSummary: {
     scope: `${scope}.dailySMSReciptsSummary`,
     options: {
       defaultValue: 'Daily SMS Receipts Summary Enabled',
     },
   },
   dailySMSRecipts: {
     scope: `${scope}.dailySMSRecipts`,
     options: {
       defaultValue: 'Daily SMS Receipts Summary Time ',
     },
   },
   weeklySMSReciptsSummary: {
     scope: `${scope}.weeklySMSReciptsSummary`,
     options: {
       defaultValue: 'Weekly SMS Receipts Summary Enabled ',
     },
   },
   weeklySMSReciptsSummaryTime: {
     scope: `${scope}.weeklySMSReciptsSummaryTime`,
     options: {
       defaultValue: 'Weekly SMS Receipts Summary Time',
     },
   },
   reciptsSummaryPhoneNum: {
     scope: `${scope}.reciptsSummaryPhoneNum`,
     options: {
       defaultValue: 'Receipts Summary Phone Number',
     },
   },
   daybookClientSMSNof: {
     scope: `${scope}.daybookClientSMSNof`,
     options: {
       defaultValue: 'DayBook Client SMS Notification: New Appointment',
     },
   },
   daybookClientSMSNofNewApp: {
     scope: `${scope}.daybookClientSMSNofNewApp`,
     options: {
       defaultValue: 'DayBook Client SMS Notification: New Appointment Message',
     },
   },
   daybookClientSMSNofAppRes: {
     scope: `${scope}.daybookClientSMSNofAppRes`,
     options: {
       defaultValue: 'DayBook Client SMS Notification: Appointment Rescheduled',
     },
   },
   daybookClientSMSNofAppMess: {
     scope: `${scope}.daybookClientSMSNofAppMess`,
     options: {
       defaultValue: 'DayBook Client SMS Notification: Appointment Rescheduled Message',
     },
   },
   daybookClientSMSNofAppCanceled: {
     scope: `${scope}.daybookClientSMSNofAppCanceled`,
     options: {
       defaultValue: 'DayBook Client SMS Notification: Appointment Cancelled',
     },
   },
   daybookClientSMSNofCanceled: {
     scope: `${scope}.daybookClientSMSNofCanceled`,
     options: {
       defaultValue: 'DayBook Client SMS Notification: Appointment Cancelled Message',
     },
   },
   marketingSMSMonthTreat: {
     scope: `${scope}.marketingSMSMonthTreat`,
     options: {
       defaultValue: 'Marketing SMS Monthly Treatments Notification - Global CRON Enabled',
     },
   },
   marketingSMSMonthTreatNofTime: {
     scope: `${scope}.marketingSMSMonthTreatNofTime`,
     options: {
       defaultValue: 'Marketing SMS Monthly Treatments Notification Time ',
     },
   },
   marketingSMSMonthProdNofTime: {
     scope: `${scope}.marketingSMSMonthProdNofTime`,
     options: {
       defaultValue: 'Marketing SMS Monthly Products Notification - Global CRON Enabled',
     },
   },
   marketingSMSMonthProdNofTimee: {
     scope: `${scope}.marketingSMSMonthProdNofTimee`,
     options: {
       defaultValue: 'Marketing SMS Monthly Products Notification Time',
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
