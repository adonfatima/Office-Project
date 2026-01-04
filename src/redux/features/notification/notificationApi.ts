/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "../../hooks/baseApi";
import { NotificationResponse } from "../../../chat/notification.types";

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<
      NotificationResponse,
      { page: number; limit: number }
    >({
      query: ({ page, limit }) => ({
        url: `/auth/notifications`,
        params: { page, limit },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "Notification" as const,
                id,
              })),
              { type: "Notification", id: "LIST" },
            ]
          : [{ type: "Notification", id: "LIST" }],
    }),
    markAsRead: builder.mutation<any, string>({
      query: (id) => ({
        url: `/auth/notifications/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: (_, __, id) => [{ type: "Notification", id }],
    }),
    markAllAsRead: builder.mutation<any, void>({
      query: () => ({
        url: `/auth/notifications`,
        method: "PATCH",
      }),
      invalidatesTags: [{ type: "Notification", id: "LIST" }],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
} = notificationApi;
