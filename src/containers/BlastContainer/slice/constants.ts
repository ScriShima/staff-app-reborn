/**
 *
 */
const scope = 'src/containers/TopUpCredits';

/*** */
export const WebService = {
  SEND_BLAST_MESSAGE: 'send_blast_message',
  INITIALIZE_PAYMENT: 'initialize_payment',
  GET_LIST_PAYMENT_PROCESORS: 'get_list_payment_procesors',
  PROCESS_PAYMENT: 'ProcessPayment',
  GET_SMS_CREDIT_BALANCE: 'get_sms_credit_balance',
};
/*** */
export const SEND_BLAST_MESSAGE = `${scope}/SEND_BLAST_MESSAGE`;
export const SEND_BLAST_MESSAGE_SUCCESS = `${scope}/SEND_BLAST_MESSAGE_SUCCESS`;
export const SEND_BLAST_MESSAGE_ERROR = `${scope}/SEND_BLAST_MESSAGE_ERROR`;

export const INITIALIZE_PAYMENT = `${scope}/INITIALIZE_PAYMENT`;
export const INITIALIZE_PAYMENT_SUCCESS = `${scope}/INITIALIZE_PAYMENT_SUCCESS`;
export const INITIALIZE_PAYMENT_ERROR = `${scope}/INITIALIZE_PAYMENT_ERROR`;

export const GET_LIST_PAYMENT_PROCESORS = `${scope}/GET_LIST_PAYMENT_PROCESORS`;
export const GET_LIST_PAYMENT_PROCESORS_SUCCESS = `${scope}/GET_LIST_PAYMENT_PROCESORS_SUCCESS`;
export const GET_LIST_PAYMENT_PROCESORS_ERROR = `${scope}/GET_LIST_PAYMENT_PROCESORS_ERROR`;

export const PROCESS_PAYMENT = `${scope}/PROCESS_PAYMENT`;
export const PROCESS_PAYMENT_SUCCESS = `${scope}/PROCESS_PAYMENT_SUCCESS`;
export const PROCESS_PAYMENT_ERROR = `${scope}/PROCESS_PAYMENT_ERROR`;

export const GET_SMS_CREDIT_BALANCE = `${scope}/GET_SMS_CREDIT_BALANCE`;
export const GET_SMS_CREDIT_BALANCE_SUCCESS = `${scope}/GET_SMS_CREDIT_BALANCE_SUCCESS`;
export const GET_SMS_CREDIT_BALANCE_ERROR = `${scope}/GET_SMS_CREDIT_BALANCE_ERROR`;

export const CLEAN_INIT_PAYMENT = `${scope}/CLEAN_INIT_PAYMENT`;
