
// superAdminSettingsApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import { AdminInvitePayload, AdminListResponse, ApiResponse, NotificationSettings, UpdateRolePayload, UserProfile } from "@/redux/types/superAdminSettings";


export const superAdminSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get current user profile
    getProfile: builder.query<ApiResponse<UserProfile>, void>({
      query: () => ({
        url: "/auth/profile",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),

    // Update profile (multipart/form-data)
    updateProfile: builder.mutation<ApiResponse<UserProfile>, FormData>({
      query: (formData) => ({
        url: "/auth",
        method: "PATCH",
        body: formData,
        // Don't set Content-Type header, let browser handle it for FormData
      }),
      invalidatesTags: ["Profile"],
    }),

    // Get notification settings
    getNotificationSettings: builder.query<ApiResponse<NotificationSettings>, void>({
      query: () => ({
        url: "/auth/notification-setting",
        method: "GET",
      }),
      providesTags: ["Notification"],
    }),

    // Update notification settings
    updateNotificationSettings: builder.mutation<ApiResponse<NotificationSettings>, NotificationSettings>({
      query: (settings) => ({
        url: "/auth/notification-setting",
        method: "PATCH",
        body: settings,
      }),
      invalidatesTags: ["Notification"],
    }),

    // Get all admin users
    getAdmins: builder.query<AdminListResponse, void>({
      query: () => ({
        url: "/auth/admin",
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    // Invite new admin
    inviteAdmin: builder.mutation<ApiResponse<UserProfile>, AdminInvitePayload>({
      query: (payload) => ({
        url: "/auth/admin/invite",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["User"],
    }),

    // Update admin role
    updateAdminRole: builder.mutation<ApiResponse<UserProfile>, UpdateRolePayload>({
      query: ({ id, role }) => ({
        url: `/auth/admin/${id}/role`,
        method: "PATCH",
        params: { role },
      }),
      invalidatesTags: ["User"],
    }),

    // Delete admin
    deleteAdmin: builder.mutation<ApiResponse<{ id: string }>, string>({
      query: (id) => ({
        url: `/auth/admin/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
  useGetAdminsQuery,
  useInviteAdminMutation,
  useUpdateAdminRoleMutation,
  useDeleteAdminMutation,
} = superAdminSettingsApi;










// import { baseApi } from "@/redux/hooks/baseApi";
// import { AdminInvitePayload, AdminListResponse, ApiResponse, UpdateRolePayload, UserProfile } from "@/redux/types/superAdminSettings";


// export const superAdminSettingsApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     // Get current user profile
//     getProfile: builder.query<ApiResponse<UserProfile>, void>({
//       query: () => ({
//         url: "/auth/profile",
//         method: "GET",
//       }),
//       providesTags: ["User"],
//     }),

//     // Get user profile by email
//     getProfileByEmail: builder.query<ApiResponse<UserProfile>, string>({
//       query: (email) => ({
//         url: `/auth/profile/${encodeURIComponent(email)}`,
//         method: "GET",
//       }),
//       providesTags: ["User"],
//     }),

//     // Get all admin users
//     getAdmins: builder.query<AdminListResponse, void>({
//       query: () => ({
//         url: "/auth/admin",
//         method: "GET",
//       }),
//       providesTags: ["User"],
//     }),

//     // Invite new admin
//     inviteAdmin: builder.mutation<ApiResponse<UserProfile>, AdminInvitePayload>({
//       query: (payload) => ({
//         url: "/auth/admin/invite",
//         method: "POST",
//         body: payload,
//       }),
//       invalidatesTags: ["User"],
//     }),

//     // Update admin role
//     updateAdminRole: builder.mutation<ApiResponse<UserProfile>, UpdateRolePayload>({
//       query: ({ id, role }) => ({
//         url: `/auth/admin/${id}/role`,
//         method: "PATCH",
//         params: { role },
//       }),
//       invalidatesTags: ["User"],
//     }),

//     // Delete admin
//     deleteAdmin: builder.mutation<ApiResponse<{ id: string }>, string>({
//       query: (id) => ({
//         url: `/auth/admin/${id}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["User"],
//     }),
//   }),
// });

// export const {
//   useGetProfileQuery,
//   useGetProfileByEmailQuery,
//   useGetAdminsQuery,
//   useInviteAdminMutation,
//   useUpdateAdminRoleMutation,
//   useDeleteAdminMutation,
// } = superAdminSettingsApi;