import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RejuvenationListState } from './types';

const initialState: RejuvenationListState = {
  rejuvenationImages: [],
  rejuvenationProducts: [],
  loading: false,
  error: false,
};

const rejuvenationSlice = createSlice({
  name: 'rejuvenation',
  initialState,
  reducers: {
    getRejuvenationProcedureStart: (state) => {
      state.loading = true;
      state.rejuvenationImages;
      state.error = false;
    },
    getRejuvenationProcedureSuccess: (state, action: PayloadAction<any[]>) => {
      state.loading = false;
      state.rejuvenationImages = action.payload;
    },
    getRejuvenationProcedureError: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.error = action.payload;
    },
    getRejuvenationProductsStart: (state) => {
      state.loading = true;
      state.rejuvenationProducts = [];
      state.error = false;
    },
    getRejuvenationProductsSuccess: (state, action: PayloadAction<any[]>) => {
      state.loading = false;
      state.rejuvenationProducts = action.payload;
    },
    getRejuvenationProductsError: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.error = action.payload;
    },
    addRejuvenationProcedureStart: (state, action: PayloadAction<any[]>) => {
      state.loading = true;
      state.error = false;
    },
    addRejuvenationProcedureSuccess: (
      state,
      action: PayloadAction<any /* type of data */>,
    ) => {
      state.loading = false;
      // Handle success logic if needed
    },

    addRejuvenationProcedureError: (
      state,
      action: PayloadAction<any /* type of error */>,
    ) => {
      state.loading = false;
      state.error = action.payload;
    },
    deleteRejuvenationStart: (state) => {
      // state.loading = true;
      state.error = false;
    },

    deleteRejuvenationSuccess: (state) => {
      state.loading = false;
      // Handle success logic if needed
    },

    deleteRejuvenationError: (
      state,
      action: PayloadAction<any /* type of error */>,
    ) => {
      state.loading = false;
      state.error = action.payload;
    },
    resetRejuvenationProcedure: (state) => {
      state.rejuvenationImages = [];
    },
    updateRejuvenationProcedureStart: (state, action: PayloadAction<any[]>) => {
      state.loading = true;
      state.error = false;
    },
    updateRejuvenationProcedureSuccess: (
      state,
      action: PayloadAction<any /* type of data */>,
    ) => {
      state.loading = false;
    },

    updateRejuvenationProcedureError: (
      state,
      action: PayloadAction<any /* type of error */>,
    ) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  getRejuvenationProcedureStart,
  getRejuvenationProcedureSuccess,
  getRejuvenationProcedureError,
  getRejuvenationProductsStart,
  getRejuvenationProductsSuccess,
  getRejuvenationProductsError,
  addRejuvenationProcedureStart,
  addRejuvenationProcedureSuccess,
  addRejuvenationProcedureError,
  deleteRejuvenationStart,
  deleteRejuvenationSuccess,
  deleteRejuvenationError,
  resetRejuvenationProcedure,
  updateRejuvenationProcedureStart,
  updateRejuvenationProcedureSuccess,
  updateRejuvenationProcedureError,
} = rejuvenationSlice.actions;

export default rejuvenationSlice.reducer;
