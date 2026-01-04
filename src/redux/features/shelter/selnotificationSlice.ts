import {
  Notification,
  NotificationsState,
} from "@/redux/types/selNotificationTypes";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: NotificationsState = {
  notifications: [],
  loading: false,
  error: null,
  metadata: null,
  unreadCount: 0,
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    setNotifications: (state, action: PayloadAction<Notification[]>) => {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter((notif) => !notif.read).length;
    },
    setNotificationsWithMetadata: (
      state,
      action: PayloadAction<{
        notifications: Notification[];
        metadata: NotificationsState["metadata"];
      }>
    ) => {
      state.notifications = action.payload.notifications;
      state.metadata = action.payload.metadata;
      state.unreadCount = action.payload.notifications.filter(
        (notif) => !notif.read
      ).length;
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((notification) => {
        notification.read = true;
      });
      state.unreadCount = 0;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetNotifications: () => initialState,
  },
});

export const {
  setNotifications,
  setNotificationsWithMetadata,
  markAllAsRead,
  setLoading,
  setError,
  clearError,
  resetNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
