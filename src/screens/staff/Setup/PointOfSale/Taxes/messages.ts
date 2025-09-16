/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.setup.pointOfSale.taxes';

const messages = {
  Taxes: {
    scope: `${scope}.Taxes`,
    options: {
      defaultValue: 'Taxes',
    },
  },
  TaxRates: {
    scope: `${scope}.TaxRates`,
    options: {
      defaultValue: 'Tax Rates',
    },
  },
  description: {
    scope: `${scope}.description`,
    options: {
      defaultValue: "Add and modify your business' tax rates.",
    },
  },
  ProductTax: {
    scope: `${scope}.ProductTax`,
    options: {
      defaultValue: 'Product Tax Rates',
    },
  },
  GeneralTax: {
    scope: `${scope}.GeneralTax`,
    options: {
      defaultValue: 'General Tax Rates',
    },
  },
  
  // Static taxes
  powerPlates: {
    scope: `${scope}.powerPlates`,
    options: {
      defaultValue: 'Tax Rate for Power Plates Packages',
    },
  },
  tanning1: {
    scope: `${scope}.tanning1`,
    options: {
      defaultValue: 'Tax Rate for Tanning Packages',
    },
  },
  tanning2: {
    scope: `${scope}.tanning2`,
    options: {
      defaultValue: 'Tax Rate for Tanning Products',
    },
  },
  redLight: {
    scope: `${scope}.redLight`,
    options: {
      defaultValue: 'Tax Rate for Red Light Therapy Packages',
    },
  },
  discount: {
    scope: `${scope}.discount`,
    options: {
      defaultValue: 'Tax Rate for Discount Codes',
    },
  },
  drinks: {
    scope: `${scope}.drinks`,
    options: {
      defaultValue: 'Tax Rate for Appointment Drinks',
    },
  },
  treatwell: {
    scope: `${scope}.treatwell`,
    options: {
      defaultValue: 'Tax Rate for New Treatwell Services',
    },
  },
  
  Save: {
    scope: `${scope}.Save`,
    options: {
      defaultValue: 'Save',
    },
  },
  Cancel: {
    scope: `${scope}.Cancel`,
    options: {
      defaultValue: 'Cancel',
    },
  },
  
  // Product taxes
  Value: {
    scope: `${scope}.Value`,
    options: {
      defaultValue: 'Value',
    },
  },
  Name: {
    scope: `${scope}.Name`,
    options: {
      defaultValue: 'Name',
    },
  },
  Edit: {
    scope: `${scope}.Edit`,
    options: {
      defaultValue: 'Edit',
    },
  },
  AddTax: {
    scope: `${scope}.AddTax`,
    options: {
      defaultValue: 'Add Tax Rate',
    },
  },
  
  // Add / Edit
  addFail: {
    scope: `${scope}.addFail`,
    options: {
      defaultValue: 'Could not add tax rate',
    },
  },
  addSucc: {
    scope: `${scope}.addSucc`,
    options: {
      defaultValue: 'Tax rate added successfully',
    },
  },
  BillName: {
    scope: `${scope}.BillName`,
    options: {
      defaultValue: 'Bill Name',
    },
  },
  
  editFail: {
    scope: `${scope}.editFail`,
    options: {
      defaultValue: 'Could not edit tax rate',
    },
  },
  editSucc: {
    scope: `${scope}.editSucc`,
    options: {
      defaultValue: 'Tax rate edited successfully',
    },
  },
  EditTax: {
    scope: `${scope}.EditTax`,
    options: {
      defaultValue: 'Edit Tax Rate',
    },
  },
  
};

export default messages;
