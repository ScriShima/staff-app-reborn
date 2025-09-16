/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.reports';

const messages = {
  Reports: {
    scope: `${scope}.Reports`,
    options: {
      defaultValue: 'Reports',
    },
  },
  reportsDesc: {
    scope: `${scope}.reportsDesc`,
    options: {
      defaultValue:
        'Analyse the performance of your business by comparing sales across products, staff, channels and more',
    },
  },

  // Reports
  clientServices: {
    scope: `${scope}.clientServices`,
    options: {
      defaultValue: 'Client Services Activities',
    },
  },
  employeeSales: {
    scope: `${scope}.employeeSales`,
    options: {
      defaultValue: 'Export Employee Product Sales',
    },
  },
  apiCalls: {
    scope: `${scope}.apiCalls`,
    options: {
      defaultValue: 'API Calls',
    },
  },
  findUs: {
    scope: `${scope}.exportClients`,
    options: {
      defaultValue: 'Export Clients',
    },
  },
  businessSales: {
    scope: `${scope}.businessSales`,
    options: {
      defaultValue: 'Export Business Sales Data',
    },
  },

  // Client
  SelectClient: {
    scope: `${scope}.SelectClient`,
    options: {
      defaultValue: 'Select Client',
    },
  },
  Search: {
    scope: `${scope}.Search`,
    options: {
      defaultValue: 'Search by phone, email, name',
    },
  },

  // Select Date
  Today: {
    scope: `${scope}.Today`,
    options: {
      defaultValue: 'Today',
    },
  },
  Yesterday: {
    scope: `${scope}.Yesterday`,
    options: {
      defaultValue: 'Yesterday',
    },
  },
  Last: {
    scope: `${scope}.Last`,
    options: {
      defaultValue: 'Last',
    },
  },
  days: {
    scope: `${scope}.days`,
    options: {
      defaultValue: 'days',
    },
  },
  week: {
    scope: `${scope}.week`,
    options: {
      defaultValue: 'week',
    },
  },
  month: {
    scope: `${scope}.month`,
    options: {
      defaultValue: 'month',
    },
  },
  months: {
    scope: `${scope}.months`,
    options: {
      defaultValue: 'months',
    },
  },
  year: {
    scope: `${scope}.year`,
    options: {
      defaultValue: 'year',
    },
  },
  years: {
    scope: `${scope}.years`,
    options: {
      defaultValue: 'years',
    },
  },

  toastDate: {
    scope: `${scope}.toastDate`,
    options: {
      defaultValue:
        'Selected date is after today. Please select a different date.',
    },
  },
  GenerateReport: {
    scope: `${scope}.GenerateReport`,
    options: {
      defaultValue: 'Generate Report',
    },
  },
  CustomDate: {
    scope: `${scope}.CustomDate`,
    options: {
      defaultValue: 'Select Date',
    },
  },
  export: {
    scope: `${scope}.export`,
    options: {
      defaultValue: 'Export data to XLSX',
    },
  },

  toastNotFound: {
    scope: `${scope}.toastNotFound`,
    options: {
      defaultValue: 'Report category not found.',
    },
  },
  toastEmpty: {
    scope: `${scope}.toastEmpty`,
    options: {
      defaultValue: 'Report is empty! Please choose other settings.',
    },
  },
  toastSaved: {
    scope: `${scope}.toastSaved`,
    options: {
      defaultValue: 'Report saved!',
    },
  },
  toastNoAcess: {
    scope: `${scope}.toastNoAcess`,
    options: {
      defaultValue:
        'There is some Access error! Check your app accessibility settings!',
    },
  },
  toastView: {
    scope: `${scope}.toastView`,
    options: {
      defaultValue: 'Tap to view report',
    },
  },

  // Permissions
  ReadStorage: {
    scope: `${scope}.ReadStorage`,
    options: {
      defaultValue: 'Read Storage',
    },
  },
  readPerm: {
    scope: `${scope}.readPerm`,
    options: {
      defaultValue: 'Permission to read storage.',
    },
  },
  AskMeLater: {
    scope: `${scope}.AskMeLater`,
    options: {
      defaultValue: 'Ask Me Later',
    },
  },
  Cancel: {
    scope: `${scope}.Cancel`,
    options: {
      defaultValue: 'Cancel',
    },
  },
  WriteStorage: {
    scope: `${scope}.WriteStorage`,
    options: {
      defaultValue: 'Write Storage',
    },
  },
  writePerm: {
    scope: `${scope}.writePerm`,
    options: {
      defaultValue: 'Permission to write storage.',
    },
  },
};

export default messages;
