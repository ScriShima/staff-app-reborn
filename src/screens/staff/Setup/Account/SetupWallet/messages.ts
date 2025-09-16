/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup.Account.SetupWallet';

const messages = {
   error: {
     scope: `${scope}.`,
     options: {
       defaultValue: 'Invalid offset!',
     },
   },
   slectContact: {
     scope: `${scope}.slectContact`,
     options: {
       defaultValue: 'Select a Contact',
     },
   },
   search: {
     scope: `${scope}.search`,
     options: {
       defaultValue: 'Search by phone, email, name',
     },
   },
};

export default messages;
