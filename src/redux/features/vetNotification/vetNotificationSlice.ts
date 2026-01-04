// src/redux/features/vetNotification/vetNotificationSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { VetNotification } from "@/redux/types/vetNotificationTypes";

interface VetNotificationState {
  notifications: VetNotification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  } | null;
}

const initialState: VetNotificationState = {
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
  metadata: null,
};

const vetNotificationSlice = createSlice({
  name: "vetNotification",
  initialState,
  reducers: {
    setNotifications: (state, action: PayloadAction<VetNotification[]>) => {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter((n) => !n.read).length;
    },
    addNotification: (state, action: PayloadAction<VetNotification>) => {
      state.notifications.unshift(action.payload);
      if (!action.payload.read) {
        state.unreadCount += 1;
      }
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(
        (n) => n.id === action.payload
      );
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount -= 1;
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((notification) => {
        notification.read = true;
      });
      state.unreadCount = 0;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setMetadata: (
      state,
      action: PayloadAction<{
        page: number;
        limit: number;
        total: number;
        totalPage: number;
      }>
    ) => {
      state.metadata = action.payload;
    },
    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
      state.metadata = null;
    },
  },
});

export const {
  setNotifications,
  addNotification,
  markAsRead,
  markAllAsRead,
  setLoading,
  setError,
  setMetadata,
  clearNotifications,
} = vetNotificationSlice.actions;

export default vetNotificationSlice.reducer;