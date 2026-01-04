// src/redux/features/notifications/notificationApi.ts

import { baseApi } from "@/redux/hooks/baseApi";
import { DeleteNotificationResponse, MarkAllAsReadResponse, MarkAsReadResponse, NotificationFilters, NotificationsResponse } from "@/redux/types/selNotificationTypes";


export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get user notifications with pagination
    getNotifications: builder.query<NotificationsResponse, NotificationFilters>({
      query: ({ page = 1, limit = 50, read } = {}) => {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: limit.toString(),
        });
        
        if (read !== undefined) {
          params.append('read', read.toString());
        }
        
        return {
          url: `/auth/notifications?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ['Notifications'],
      transformResponse: (response: NotificationsResponse) => {
        return {
          ...response,
          data: response.data.map(notification => ({
            ...notification,
            meta: {
              ...notification.meta,
              others: notification.meta.others || {},
            },
          })),
        };
      },
    }),

    // Mark a notification as read
    markNotificationAsRead: builder.mutation<MarkAsReadResponse, string>({
      query: (notificationId) => ({
        url: `/auth/notifications/${notificationId}/read`,
        method: "PUT",
      }),
      invalidatesTags: ['Notifications'],
    }),

    // Mark all notifications as read
    markAllNotificationsAsRead: builder.mutation<MarkAllAsReadResponse, void>({
      query: () => ({
        url: `/auth/notifications/read-all`,
        method: "PUT",
      }),
      invalidatesTags: ['Notifications'],
    }),

    // Delete a notification
    deleteNotification: builder.mutation<DeleteNotificationResponse, string>({
      query: (notificationId) => ({
        url: `/auth/notifications/${notificationId}`,
        method: "DELETE",
      }),
      invalidatesTags: ['Notifications'],
    }),

    // Get unread notifications count
    getUnreadCount: builder.query<{ count: number }, void>({
      query: () => ({
        url: `/auth/notifications/unread-count`,
        method: "GET",
      }),
      providesTags: ['Notifications'],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
  useDeleteNotificationMutation,
  useGetUnreadCountQuery,
} = notificationApi;