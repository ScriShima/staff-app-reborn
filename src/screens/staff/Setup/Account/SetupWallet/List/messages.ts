/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup.Account.SetupWallet.List';

const messages = {
   withdrawal: {
     scope: `${scope}.withdrawal`,
     options: {
       defaultValue: 'Withdrawal',
     },
   },
   deposit: {
     scope: `${scope}.deposit`,
     options: {
       defaultValue: 'Deposit',
     },
   },
   other: {
     scope: `${scope}.other`,
     options: {
       defaultValue: 'Other',
     },
   },
   balance: {
     scope: `${scope}.balance`,
     options: {
       defaultValue: 'Balance',
     },
   },
   Amount: {
     scope: `${scope}.Amount`,
     options: {
       defaultValue: 'Amount:',
     },
   },
   noBalance: {
     scope: `${scope}.noBalance`,
     options: {
       defaultValue: 'No deposits or withdrawals found.',
     },
   },
   edit: {
     scope: `${scope}.edit`,
     options: {
       defaultValue: 'Edit',
     },
   },
   before: {
     scope: `${scope}.before`,
     options: {
       defaultValue: 'Before',
     },
   },
   after: {
     scope: `${scope}.after`,
     options: {
       defaultValue: 'After',
     },
   },
   with: {
     scope: `${scope}.with`,
     options: {
       defaultValue: 'with',
     },
   },
   from: {
     scope: `${scope}.from`,
     options: {
       defaultValue: 'from',
     },
   },
   
};

export default messages;
