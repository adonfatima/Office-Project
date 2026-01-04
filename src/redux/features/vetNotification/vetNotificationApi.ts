// src/redux/features/vetNotification/vetNotificationApi.ts

import { baseApi } from "@/redux/hooks/baseApi";
import { MarkAllAsReadResponse } from "@/redux/types/selNotificationTypes";
import { VetNotificationResponse } from "@/redux/types/vetNotificationTypes";

export const vetNotificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get notifications with pagination
    getVetNotifications: builder.query<
      VetNotificationResponse,
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 50 } = {}) => ({
        url: "/auth/notifications",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["Notifications"],
    }),

    // Mark all notifications as read
    markAllNotificationsAsRead: builder.mutation<MarkAllAsReadResponse, void>({
      query: () => ({
        url: "/auth/notifications/read-all",
        method: "PATCH",
      }),
      invalidatesTags: ["Notifications"],
    }),
  }),
});

export const {
  useGetVetNotificationsQuery,
  useLazyGetVetNotificationsQuery,
  useMarkAllNotificationsAsReadMutation,
} = vetNotificationApi;
