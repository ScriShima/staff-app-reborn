/*
 *
 *  reducer
 *
 */

import { PayloadAction } from '@reduxjs/toolkit';
import { NotificationContainerState, Notification } from './types';

export const initialState: NotificationContainerState = {
  loading: {
    getMyNotifications: false,
    addMyNotifications: false,
    addToken: false,
  },
  error: {
    getMyNotifications: false,
    addMyNotifications: false,
    addToken: false,
  },

  notifications: [],
  notificationToken: null,
};

export default {
  addNotificationToken: (
    state: NotificationContainerState,
    action: PayloadAction<{ token: string }>,
  ) => {
    state.loading = { ...state.loading, addToken: true };
    state.error = { ...state.error, addToken: false };
  },
  addNotificationTokenSuccess: (
    state: NotificationContainerState,
    { payload: { token } }: PayloadAction<{ token: string }>,
  ) => {
    state.loading = { ...state.loading, addToken: false };
    state.error = { ...state.error, addToken: false };
    state.notificationToken = token;
  },
  addNotificationTokenError: (
    state: NotificationContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, addToken: true };
    state.error = { ...state.error, addToken: error };
  },
  addNotifications: (
    state: NotificationContainerState,
    action: PayloadAction<{ notification: Notification }>,
  ) => {
    state.loading = { ...state.loading, addMyNotifications: true };
    state.error = { ...state.error, addMyNotifications: false };
  },
  addNotificationsSuccess: (
    state: NotificationContainerState,
    {
      payload: { notification },
    }: PayloadAction<{ notification: Notification }>,
  ) => {
    state.loading = { ...state.loading, addMyNotifications: false };
    state.error = { ...state.error, addMyNotifications: false };
    state.notifications = [...state.notifications, notification];
  },
  addNotificationsError: (
    state: NotificationContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, addMyNotifications: true };
    state.error = { ...state.error, addMyNotifications: error };
  },

  getMyNotifications: (
    state: NotificationContainerState,
    action: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getMyNotifications: true };
    state.error = { ...state.error, getMyNotifications: false };
  },
  getMyNotificationsSuccess: (
    state: NotificationContainerState,
    {
      payload: { notifications },
    }: PayloadAction<{ notifications: Notification[] }>,
  ) => {
    state.loading = { ...state.loading, getMyNotifications: false };
    state.error = { ...state.error, getMyNotifications: false };
    state.notifications = notifications;
  },
  getMyNotificationsError: (
    state: NotificationContainerState,
    { payload: { error } }: PayloadAction<any>,
  ) => {
    state.loading = { ...state.loading, getMyNotifications: true };
    state.error = { ...state.error, getMyNotifications: error };
  },
};
