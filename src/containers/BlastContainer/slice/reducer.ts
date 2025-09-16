/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { BlastContainerState, Notification } from './types';
import {
  CLEAN_INIT_PAYMENT,
  GET_LIST_PAYMENT_PROCESORS,
  GET_LIST_PAYMENT_PROCESORS_ERROR,
  GET_LIST_PAYMENT_PROCESORS_SUCCESS,
  GET_SMS_CREDIT_BALANCE,
  GET_SMS_CREDIT_BALANCE_ERROR,
  GET_SMS_CREDIT_BALANCE_SUCCESS,
  INITIALIZE_PAYMENT,
  INITIALIZE_PAYMENT_ERROR,
  INITIALIZE_PAYMENT_SUCCESS,
  PROCESS_PAYMENT,
  PROCESS_PAYMENT_ERROR,
  PROCESS_PAYMENT_SUCCESS,
  SEND_BLAST_MESSAGE,
  SEND_BLAST_MESSAGE_ERROR,
  SEND_BLAST_MESSAGE_SUCCESS,
} from './constants';
import produce from 'immer';

export const initialState: BlastContainerState = {
  loading: {
    sendMessage: false,
    initializePayment: false,
    getPaymentProcesors: false,
    ProcessPayment: false,
    getCreditBalance: false,
  },
  error: {
    sendMessage: false,
    initializePayment: false,
    getPaymentProcesors: false,
    ProcessPayment: false,
    getCreditBalance: false,
  },

  services: [],
  clients: [],
  initPayment: '',
  bundles: [],
  creditBalance: [],
};

const reviewsReducer = produce((draft, action) => {
  switch (action.type) {
    case SEND_BLAST_MESSAGE:
      draft.loading.sendMessage = true;
      break;
    case SEND_BLAST_MESSAGE_ERROR:
      draft.loading.sendMessage = false;
      draft.error.sendMessage = action.error;
      break;
    case SEND_BLAST_MESSAGE_SUCCESS:
      draft.loading.sendMessage = false;
      break;
    case GET_LIST_PAYMENT_PROCESORS:
      draft.loading.getPaymentProcesors = true;
      break;
    case GET_LIST_PAYMENT_PROCESORS_ERROR:
      draft.loading.getPaymentProcesors = false;
      draft.error.getPaymentProcesors = action.error;
      break;
    case GET_LIST_PAYMENT_PROCESORS_SUCCESS:
      draft.loading.getPaymentProcesors = false;
      draft.bundles = action.bundles;
      break;
    case INITIALIZE_PAYMENT:
      draft.loading.initializePayment = true;
      break;
    case INITIALIZE_PAYMENT_ERROR:
      draft.loading.initializePayment = false;
      draft.error.initializePayment = action.error;
      break;
    case INITIALIZE_PAYMENT_SUCCESS:
      draft.loading.initializePayment = false;
      draft.initPayment = action.initPayment;
      break;
    case PROCESS_PAYMENT:
      draft.loading.ProcessPayment = true;
      break;
    case PROCESS_PAYMENT_ERROR:
      draft.loading.ProcessPayment = false;
      draft.error.ProcessPayment = action.error;
      break;
    case PROCESS_PAYMENT_SUCCESS:
      draft.loading.ProcessPayment = false;
      break;
    case GET_SMS_CREDIT_BALANCE:
      draft.loading.getCreditBalance = true;
      break;
    case GET_SMS_CREDIT_BALANCE_ERROR:
      draft.loading.getCreditBalance = false;
      draft.error.getPaymentProcesors = action.error;
      break;
    case GET_SMS_CREDIT_BALANCE_SUCCESS:
      draft.loading.ProcessPayment = false;
      draft.creditBalance = action.creditBalance;
      break;
    case CLEAN_INIT_PAYMENT:
      draft.initPayment = '';
  }
}, initialState);

export default reviewsReducer;
