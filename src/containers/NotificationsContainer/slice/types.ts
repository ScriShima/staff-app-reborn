export type Notification = {
  title: string;
  text: string;
  data: any;
};

export interface NotificationContainerState {
  loading: {
    getMyNotifications: boolean;
    addMyNotifications: boolean;
    addToken: boolean;
  };
  error: {
    getMyNotifications: any;
    addMyNotifications: any;
    addToken: any;
  };
  notifications: Notification[];
  notificationToken: string | null;
}
