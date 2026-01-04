/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "@/redux/hooks/baseApi";
import {
  DriverProfile,
  DriverDocumentsResponse,
  OperatingSchedule,
  NotificationSettings,
  //   UpdateDriverProfileData,
  UpdateOperatingScheduleData,
  UpdateNotificationSettingsData,
  UploadDocumentData,
  ApiResponse,
} from "@/redux/types/driverSettingsType";

export const driverSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get driver profile
    getDriverProfile: builder.query<ApiResponse<DriverProfile>, void>({
      query: () => ({
        url: "/auth/profile",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),

    // Update driver profile
    updateDriverProfile: builder.mutation<ApiResponse<DriverProfile>, FormData>(
      {
        query: (formData) => ({
          url: "/auth/driver/profile",
          method: "PATCH",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
        invalidatesTags: ["Profile"],
      }
    ),

    // Get operating schedule
    getOperatingSchedule: builder.query<ApiResponse<OperatingSchedule>, void>({
      query: () => ({
        url: "/auth/operating-schedule",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),

    // Update operating schedule
    updateOperatingSchedule: builder.mutation<
      ApiResponse<null>,
      UpdateOperatingScheduleData
    >({
      query: (data) => ({
        url: "/auth/operating-schedule",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Profile"],
    }),

    // Get driver documents
    getDriverDocuments: builder.query<
      ApiResponse<DriverDocumentsResponse>,
      void
    >({
      query: () => ({
        url: "/driver/driver/me/document",
        method: "GET",
      }),
      providesTags: ["DriverDocuments"],
    }),

    // Upload document
    uploadDriverDocument: builder.mutation<ApiResponse<any>, UploadDocumentData>({
      query: ({ type, document }) => {
        const formData = new FormData();
        formData.append("document", document);

        return {
          url: `/driver/driver/me/document/${type}`,
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: ["DriverDocuments"],
    }),

    // Get notification settings
    getNotificationSettings: builder.query<
      ApiResponse<NotificationSettings>,
      void
    >({
      query: () => ({
        url: "/auth/notification-setting",
        method: "GET",
      }),
      providesTags: ["Notification"],
    }),

    // Delete driver document
    deleteDriverDocument: builder.mutation<ApiResponse<null>, string>({
      query: (type) => ({
        url: `/driver/driver/document/${type}`,
        method: "DELETE",
      }),
      invalidatesTags: ["DriverDocuments"],
    }),

    // Update notification settings
    updateNotificationSettings: builder.mutation<
      ApiResponse<NotificationSettings>,
      UpdateNotificationSettingsData
    >({
      query: (data) => ({
        url: "/auth/notification-setting",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  useGetDriverProfileQuery,
  useUpdateDriverProfileMutation,
  useGetOperatingScheduleQuery,
  useUpdateOperatingScheduleMutation,
  useGetDriverDocumentsQuery,
  useUploadDriverDocumentMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
  useDeleteDriverDocumentMutation,
} = driverSettingsApi;
