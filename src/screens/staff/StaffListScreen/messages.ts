export const scope = 'app.screen.staff';

const messages = {
  remove: {
    scope: `${scope}.remove`,
    options: {
      defaultValue: 'Remove',
    },
  },
  useCamera: {
    scope: `${scope}.useCamera`,
    options: {
      defaultValue: 'Use the camera',
    },
  },
  browsePhoto: {
    scope: `${scope}.browsePhoto`,
    options: {
      defaultValue: 'Browse your photos',
    },
  },
  cancel: {
    scope: `${scope}.cancel`,
    options: {
      defaultValue: 'Cancel',
    },
  },
  staffAdded: {
    scope: `${scope}.staffAdded`,
    options: {
      defaultValue: 'Staff added successfully',
    },
  },
  addStaff: {
    scope: `${scope}.addStaff`,
    options: {
      defaultValue: 'Add staff',
    },
  },
  fullName: {
    scope: `${scope}.fullName`,
    options: {
      defaultValue: 'Full name',
    },
  },
  nickname: {
    scope: `${scope}.nickname`,
    options: {
      defaultValue: 'Nickname',
    },
  },
  barcode: {
    scope: `${scope}.barcode`,
    options: {
      defaultValue: 'Barcode',
    },
  },
  phone: {
    scope: `${scope}.phone`,
    options: {
      defaultValue: 'Phone No.',
    },
  },
  type: {
    scope: `${scope}.type`,
    options: {
      defaultValue: 'Type',
    },
  },
  location: {
    scope: `${scope}.location`,
    options: {
      defaultValue: 'Location',
    },
  },
  allowDel: {
    scope: `${scope}.allowDel`,
    options: {
      defaultValue: 'Allow deletion of clients',
    },
  },
  showInDaybook: {
    scope: `${scope}.showInDaybook`,
    options: {
      defaultValue: 'Show in DayBook',
    },
  },
  showInOnline: {
    scope: `${scope}.showInOnline`,
    options: {
      defaultValue: "Show in Online Booking ('Show in DayBook' also required)",
    },
  },
  enableDaybook: {
    scope: `${scope}.enableDaybook`,
    options: {
      defaultValue: 'Enable DayBook Email Notifications',
    },
  },
  showInReports: {
    scope: `${scope}.showInReports`,
    options: {
      defaultValue: 'Show in reports',
    },
  },
  showInHistory: {
    scope: `${scope}.showInHistory`,
    options: {
      defaultValue: 'Show in history',
    },
  },
  ignoreClockin: {
    scope: `${scope}.ignoreClockin`,
    options: {
      defaultValue: 'Ignore clock-in check (operate transactions and day book)',
    },
  },
  cartArea: {
    scope: `${scope}.cartArea`,
    options: {
      defaultValue: 'Cart area enabled',
    },
  },
  enableVoid: {
    scope: `${scope}.enableVoid`,
    options: {
      defaultValue: 'Enable voiding of bills/receipts ',
    },
  },
  enableDel: {
    scope: `${scope}.enableDel`,
    options: {
      defaultValue: 'Enable deletion of bills/receipts ',
    },
  },
  enableListingTasks: {
    scope: `${scope}.enableListingTasks`,
    options: {
      defaultValue: 'Enable listing of tasks from all departments',
    },
  },
  enableListingStaff: {
    scope: `${scope}.enableListingStaff`,
    options: {
      defaultValue: 'Enable listing of other staff assigned tasks',
    },
  },
  disableLogin: {
    scope: `${scope}.disableLogin`,
    options: {
      defaultValue: 'Disable login (CRM)',
    },
  },
  hideClientPhoneEmailCRM: {
    scope: `${scope}.hideClientPhoneEmailCRM`,
    options: {
      defaultValue: 'Hide client phone and email (CRM)',
    },
  },
  hideClientPhoneEmailOnline: {
    scope: `${scope}.hideClientPhoneEmailOnline`,
    options: {
      defaultValue: 'Hide client phone and email (online booking staff admin)',
    },
  },
  disableClientProfile: {
    scope: `${scope}.disableClientProfile`,
    options: {
      defaultValue: 'Disable client profile page (online booking staff admin)',
    },
  },
  disableListingApp: {
    scope: `${scope}.disableListingApp`,
    options: {
      defaultValue: 'Disable listing of other staff appointments',
    },
  },
  disableListingAppOnline: {
    scope: `${scope}.disableListingAppOnline`,
    options: {
      defaultValue:
        'Disable listing of other staff appointments (online booking staff admin / mobile)',
    },
  },
  restrictAccess: {
    scope: `${scope}.restrictAccess`,
    options: {
      defaultValue: 'Restrict access to other locations',
    },
  },
  enableEditing: {
    scope: `${scope}.enableEditing`,
    options: {
      defaultValue: 'Enable editing of client account balance',
    },
  },
  disableListing: {
    scope: `${scope}.disableListing`,
    options: {
      defaultValue: 'Disable listing of other staff tasks',
    },
  },
  save: {
    scope: `${scope}.save`,
    options: {
      defaultValue: 'Save',
    },
  },
  staffUpd: {
    scope: `${scope}.staffUpd`,
    options: {
      defaultValue: 'Staff updated successfully',
    },
  },
  delete: {
    scope: `${scope}.delete`,
    options: {
      defaultValue: 'Delete',
    },
  },
  edit: {
    scope: `${scope}.edit`,
    options: {
      defaultValue: 'Edit',
    },
  },
  details: {
    scope: `${scope}.details`,
    options: {
      defaultValue: 'Details',
    },
  },
  services: {
    scope: `${scope}.services`,
    options: {
      defaultValue: 'Services',
    },
  },
  areYouSure: {
    scope: `${scope}.areYouSure`,
    options: {
      defaultValue: 'Are you sure you want to delete the staff?',
    },
  },
  staffDel: {
    scope: `${scope}.staffDel`,
    options: {
      defaultValue: 'Staff deleted successfully',
    },
  },
  couldntDel: {
    scope: `${scope}.couldntDel`,
    options: {
      defaultValue: "Couldn't delete staff!",
    },
  },
  staffDetails: {
    scope: `${scope}.staffDetails`,
    options: {
      defaultValue: 'Staff details',
    },
  },
  editStaff: {
    scope: `${scope}.editStaff`,
    options: {
      defaultValue: 'Edit staff',
    },
  },
  invalidOffset: {
    scope: `${scope}.invalidOffset`,
    options: {
      defaultValue: 'Invalid offset!',
    },
  },

  staff: {
    scope: `${scope}.staff`,
    options: {
      defaultValue: 'Staff',
    },
  },
  searchBy: {
    scope: `${scope}.searchBy`,
    options: {
      defaultValue: 'Search by phone, email, name',
    },
  },
  None: {
    scope: `${scope}.None`,
    options: {
      defaultValue: 'None',
    },
  },
  SelectAll: {
    scope: `${scope}.SelectAll`,
    options: {
      defaultValue: 'Select all',
    },
  },
};

export default messages;
