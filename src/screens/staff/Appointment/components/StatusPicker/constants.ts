export const STATUS_LIST = [
  { value: 'booked', label: 'Booked' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'arrived', label: 'Arrived' },
  { value: 'being_seen', label: 'Being Seen' },
  { value: 'completed', label: 'Completed' },
  { value: 'paid', label: 'Checked out' },
  { value: 'check', label: 'Check' },
  { value: 'no_show', label: 'No-show' },
  { value: 'no_sale', label: 'No-sale' },
];

export const LANGUAGES_LIST = [
  { value: 'en', label: 'English' },
  { value: 'ro', label: 'Română' },
  { value: 'bg', label: 'Български' },
  { value: 'cs', label: 'Čeština' },
  { value: 'da', label: 'Dansk' },
  { value: 'de', label: 'Deutsch' },
  { value: 'el', label: 'Ελληνικά' },
  { value: 'es', label: 'Español' },
  { value: 'et', label: 'Eestlane' },
  { value: 'fi', label: 'Suomalainen' },
  { value: 'fr', label: 'Français' },
  { value: 'hu', label: 'Magyar' },
  { value: 'it', label: 'Italiano' },
  { value: 'lt', label: 'Lietuviškas' },
  { value: 'lv', label: 'Latvietis' },
  { value: 'nl', label: 'Nederlands' },
  { value: 'pl', label: 'Polski' },
  { value: 'pt', label: 'Português' },
  { value: 'ru', label: 'Русский' },
  { value: 'sk', label: 'Slovenský' },
  { value: 'sl', label: 'Slovenščina' },
  { value: 'sv', label: 'Svenska' },
  { value: 'zh', label: '中国人' },
];

export const STATUS_LIST_LABELS = {
  booked: 'Booked',
  confirmed: 'Confirmed',
  arrived: 'Arrived',
  being_seen: 'Being Seen',
  completed: 'Completed',
  paid: 'Checked out',
  check: 'Check',
  no_show: 'No-show',
  no_sale: 'No-sale',
};

export type AppointmentStatuses =
  | 'booked'
  | 'confirmed'
  | 'arrived'
  | 'being_seen'
  | 'completed'
  | 'paid'
  | 'check'
  | 'no_show'
  | 'no_sale';
