/*
 * addAppointment Screen messages
 */

export const scope = 'app.screen.addAppointment';

const messages = {
  hours: {
    scope: `${scope}.hours`,
    options: {
      defaultValue: 'hours',
    },
  },

  duplicateService: {
    scope: `${scope}.duplicateService`,
    options: {
      defaultValue: 'You cannot choose the same services',
    },
  },
  duplicateCourse: {
    scope: `${scope}.duplicateCourse`,
    options: {
      defaultValue: 'You cannot choose the same courses',
    },
  },
  newAppointment: {
    scope: `${scope}.newAppointment`,
    options: {
      defaultValue: 'New Appointment',
    },
  },
  invalidTime: {
    scope: `${scope}.invalidTime`,
    options: {
      defaultValue: 'You can nott choose non-working hours',
    },
  },
  Share: {
    scope: `${scope}.Share`,
    options: {
      defaultValue: 'Share',
    },
  },
  ShareLink: {
    scope: `${scope}.ShareLink`,
    options: {
      defaultValue: 'Share the link:',
    },
  },
  appointmentType: {
    scope: `${scope}.appointmentType`,
    options: {
      defaultValue: 'Appointment Type',
    },
  },
  courses: {
    scope: `${scope}.courses`,
    options: {
      defaultValue: 'Courses',
    },
  },
  Acourses: {
    scope: `${scope}.Acourses`,
    options: {
      defaultValue: 'Courses',
    },
  },
  chargeCourses: {
    scope: `${scope}.chargeCourses`,
    options: {
      defaultValue: 'Courses',
    },
  },
  services: {
    scope: `${scope}.services`,
    options: {
      defaultValue: 'Services',
    },
  },
  products: {
    scope: `${scope}.products`,
    options: {
      defaultValue: 'Products',
    },
  },
  addAService: {
    scope: `${scope}.addAService`,
    options: {
      defaultValue: 'Add service',
    },
  },
  addProduct: {
    scope: `${scope}.addProduct`,
    options: {
      defaultValue: 'add a product',
    },
  },
  addCourse: {
    scope: `${scope}.addCourse`,
    options: {
      defaultValue: 'add a course',
    },
  },
  addPackage: {
    scope: `${scope}.addPackage`,
    options: {
      defaultValue: 'add a package',
    },
  },
  addAnotherPackage: {
    scope: `${scope}.addAnotherPackage`,
    options: {
      defaultValue: 'add another package',
    },
  },

  addNewCourse: {
    scope: `${scope}.addNewCourse`,
    options: {
      defaultValue: 'add another course',
    },
  },
  addAnotherProduct: {
    scope: `${scope}.addAnotherProduct`,
    options: {
      defaultValue: 'add another product',
    },
  },
  addAnotherService: {
    scope: `${scope}.addAnotherService`,
    options: {
      defaultValue: 'add another service',
    },
  },
  date: {
    scope: `${scope}.date`,
    options: {
      defaultValue: 'Date',
    },
  },
  startTime: {
    scope: `${scope}.startTime`,
    options: {
      defaultValue: 'Start time',
    },
  },
  duration: {
    scope: `${scope}.duration`,
    options: {
      defaultValue: 'Duration',
    },
  },
  packages: {
    scope: `${scope}.packages`,
    options: {
      defaultValue: 'Packages',
    },
  },
  memberships: {
    scope: `${scope}.memberships`,
    options: {
      defaultValue: 'Memberships',
    },
  },
  addService: {
    scope: `${scope}.addService`,
    options: {
      defaultValue: 'Add a service',
    },
  },
  staff: {
    scope: `${scope}.staff`,
    options: {
      defaultValue: 'Staff',
    },
  },
  selectStaff: {
    scope: `${scope}.selectStaff`,
    options: {
      defaultValue: 'Select Staff',
    },
  },
  status: {
    scope: `${scope}.language`,
    options: {
      defaultValue: 'Language',
    },
  },
  cancel: {
    scope: `${scope}.cancel`,
    options: {
      defaultValue: 'Cancel',
    },
  },
  save: {
    scope: `${scope}.save`,
    options: {
      defaultValue: 'Save',
    },
  },
  notes: {
    scope: `${scope}.notes`,
    options: {
      defaultValue: 'Notes',
    },
  },
  NotesOnlyVisibleToStaff: {
    scope: `${scope}.NotesOnlyVisibleToStaff`,
    options: {
      defaultValue: 'Notes visible to staff only',
    },
  },
  AddCourses: {
    scope: `${scope}.courses`,
    options: {
      defaultValue: 'Packages',
    },
  },
  selectPrice: {
    scope: `${scope}.selectPrice`,
    options: {
      defaultValue: 'Select Price (Incl. Tax)',
    },
  },
  timeAlreadyBooked: {
    scope: `${scope}.timeAlreadyBooked`,
    options: {
      defaultValue: 'Time is already booked',
    },
  },
  nextAvailabeleTime: {
    scope: `${scope}.nextAvailabeleTime`,
    options: {
      defaultValue: 'The next available time is',
    },
  },
  likeToSet: {
    scope: `${scope}.likeToSet`,
    options: {
      defaultValue: 'Would you like to set the start time to it?',
    },
  },
  yes: {
    scope: `${scope}.yes`,
    options: {
      defaultValue: 'YES',
    },
  },
  no: {
    scope: `${scope}.no`,
    options: {
      defaultValue: 'NO',
    },
  },
  missingInput: {
    scope: `${scope}.missingInput`,
    options: {
      defaultValue:
        'Some inputs are missing. Make sure a user and service is selected.',
    },
  },

  missingClient: {
    scope: `${scope}.missingClient`,
    options: {
      defaultValue: 'Please select the client',
    },
  },

  addAppointmentSuccess: {
    scope: `${scope}.addAppointmentSuccess`,
    options: {
      defaultValue: 'Appointment Added Successfully.',
    },
  },
  updateAppointmentSuccess: {
    scope: `${scope}.updateAppointmentSuccess`,
    options: {
      defaultValue: 'Appointment Updated Successfully.',
    },
  },
  cancelAppointmentSuccess: {
    scope: `${scope}.cancelAppointmentSuccess`,
    options: {
      defaultValue: 'Appointment Cancelled Successfully.',
    },
  },
  cancelAppointment: {
    scope: `${scope}.cancelAppointment`,
    options: {
      defaultValue: 'Cancel Appointment',
    },
  },
  openHours: {
    scope: 'app.screen.public.register.welcomeMessages.openingHours.heading',
    options: {
      defaultValue: 'Openning Hours',
    },
  },
};

export default messages;
