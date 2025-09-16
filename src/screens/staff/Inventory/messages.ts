/*
 * ForgotPswd component messages
 */

export const scope = 'app.screen.inventory';

const messages = {
  Products: {
    scope: `${scope}.Products`,
    options: {
      defaultValue: 'Products',
    },
  },
  Stock: {
    scope: `${scope}.Stock`,
    options: {
      defaultValue: 'Stock',
    },
  },
  NewProducts: {
    scope: `${scope}.NewProducts`,
    options: {
      defaultValue: 'New product',
    },
  },

  succDelete: {
    scope: `${scope}.succDelete`,
    options: {
      defaultValue: 'Product deleted successfully',
    },
  },
  cantDelete: {
    scope: `${scope}.cantDelete`,
    options: {
      defaultValue: "Couldn't delete product!",
    },
  },
  ProductSaved: {
    scope: `${scope}.ProductSaved`,
    options: {
      defaultValue: 'Product saved',
    },
  },
  ProductDetails: {
    scope: `${scope}.ProductDetails`,
    options: {
      defaultValue: 'Product details',
    },
  },
  EditProduct: {
    scope: `${scope}.EditProduct`,
    options: {
      defaultValue: 'Edit product',
    },
  },
  AddProduct: {
    scope: `${scope}.AddProduct`,
    options: {
      defaultValue: 'Add product',
    },
  },
  Edit: {
    scope: `${scope}.Edit`,
    options: {
      defaultValue: 'Edit',
    },
  },
  Cancel: {
    scope: `${scope}.Cancel`,
    options: {
      defaultValue: 'Cancel',
    },
  },
  Location: {
    scope: `${scope}.Location`,
    options: {
      defaultValue: 'Location',
    },
  },
  AllLocations: {
    scope: `${scope}.AllLocations`,
    options: {
      defaultValue: 'All locations',
    },
  },
  Category: {
    scope: `${scope}.Category`,
    options: {
      defaultValue: 'Category',
    },
  },
  Title: {
    scope: `${scope}.Title`,
    options: {
      defaultValue: 'Title',
    },
  },
  Description: {
    scope: `${scope}.Description`,
    options: {
      defaultValue: 'Description',
    },
  },
  SellExcl: {
    scope: `${scope}.SellExcl`,
    options: {
      defaultValue: 'Sell Price(Excl. Tax)',
    },
  },
  SellIncl: {
    scope: `${scope}.SellIncl`,
    options: {
      defaultValue: 'Sell Price(Incl. Tax)',
    },
  },
  BuyExcl: {
    scope: `${scope}.BuyExcl`,
    options: {
      defaultValue: 'Buy Price(Excl. Tax)',
    },
  },
  BuyIncl: {
    scope: `${scope}.BuyIncl`,
    options: {
      defaultValue: 'Buy Price(Incl. Tax)',
    },
  },
  TaxRate: {
    scope: `${scope}.TaxRate`,
    options: {
      defaultValue: 'Tax Rate',
    },
  },
  Unit: {
    scope: `${scope}.Unit`,
    options: {
      defaultValue: 'Unit',
    },
  },
  Size: {
    scope: `${scope}.Size`,
    options: {
      defaultValue: 'Size',
    },
  },
  SKU: {
    scope: `${scope}.SKU`,
    options: {
      defaultValue: 'SKU',
    },
  },
  LotNumber: {
    scope: `${scope}.LotNumber`,
    options: {
      defaultValue: 'Lot Number',
    },
  },
  ExpiringDate: {
    scope: `${scope}.ExpiringDate`,
    options: {
      defaultValue: 'Expiring Date',
    },
  },
  Barcode: {
    scope: `${scope}.Barcode`,
    options: {
      defaultValue: 'Barcode',
    },
  },
  MinimumStock: {
    scope: `${scope}.MinimumStock`,
    options: {
      defaultValue: 'Notification Threshold Minimum Stock',
    },
  },
  MaximumStock: {
    scope: `${scope}.MaximumStock`,
    options: {
      defaultValue: 'Notification Threshold Maximum Stock',
    },
  },
  Save: {
    scope: `${scope}.Save`,
    options: {
      defaultValue: 'Save',
    },
  },
  Delete: {
    scope: `${scope}.Delete`,
    options: {
      defaultValue: 'Delete',
    },
  },
  confirmDelete: {
    scope: `${scope}.confirmDelete`,
    options: {
      defaultValue: 'Are you sure you want to delete the product?',
    },
  },
};

export default messages;
