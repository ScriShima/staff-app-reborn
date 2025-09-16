/**
 *
 */
import {
  SEND_BLAST_MESSAGE,
  SEND_BLAST_MESSAGE_SUCCESS,
  SEND_BLAST_MESSAGE_ERROR,
  INITIALIZE_PAYMENT,
  INITIALIZE_PAYMENT_SUCCESS,
  INITIALIZE_PAYMENT_ERROR,
  GET_LIST_PAYMENT_PROCESORS,
  GET_LIST_PAYMENT_PROCESORS_SUCCESS,
  GET_LIST_PAYMENT_PROCESORS_ERROR,
  PROCESS_PAYMENT,
  PROCESS_PAYMENT_SUCCESS,
  PROCESS_PAYMENT_ERROR,
  GET_SMS_CREDIT_BALANCE,
  GET_SMS_CREDIT_BALANCE_SUCCESS,
  GET_SMS_CREDIT_BALANCE_ERROR,
  CLEAN_INIT_PAYMENT,
} from './constants';
import { Notification } from './types';

/*** */
export function sendBlastMessageAction() {
  return { type: SEND_BLAST_MESSAGE };
}
export function sendBlastMessageSuccessAction(notifications: Notification[]) {
  return { type: SEND_BLAST_MESSAGE_SUCCESS, notifications };
}
export function sendBlastMessageErrorAction(error: any) {
  return { type: SEND_BLAST_MESSAGE_ERROR, error };
}

export function getPaymentProcesorsAction() {
  return { type: GET_LIST_PAYMENT_PROCESORS };
}
export function getPaymentProcesorsSuccessAction({
  bundles,
}: {
  bundles: any[];
}) {
  return { type: GET_LIST_PAYMENT_PROCESORS_SUCCESS, bundles };
}
export function getPaymentProcesorsErrorAction(error: any) {
  return { type: GET_LIST_PAYMENT_PROCESORS_ERROR, error };
}

export function initializePaymentAction({
  bundle,
  salon_id,
  category,
}: {
  bundle: number;
  salon_id: number;
  category: string;
}) {
  return {
    type: INITIALIZE_PAYMENT,
    payload: { bundle, salon_id, category },
  };
}
export function initializePaymentSuccessAction({
  initPayment,
}: {
  initPayment: any;
}) {
  return { type: INITIALIZE_PAYMENT_SUCCESS, initPayment };
}
export function initializePaymentErrorAction(error: any) {
  return { type: INITIALIZE_PAYMENT_ERROR, error };
}

export function processPaymentAction() {
  return { type: PROCESS_PAYMENT };
}
export function processPaymentSuccessAction() {
  return { type: PROCESS_PAYMENT_SUCCESS };
}
export function processPaymentErrorAction(error: any) {
  return { type: PROCESS_PAYMENT_ERROR, error };
}

export function getCreditBalanceAction() {
  return { type: GET_SMS_CREDIT_BALANCE };
}
export function getCreditBalanceSuccessAction({
  creditBalance,
}: {
  creditBalance: any[];
}) {
  return { type: GET_SMS_CREDIT_BALANCE_SUCCESS, creditBalance };
}
export function getCreditBalanceErrorAction(error: any) {
  return { type: GET_SMS_CREDIT_BALANCE_ERROR, error };
}

export function cleanInitPaymentAction() {
  return { type: CLEAN_INIT_PAYMENT };
}
