// src/redux/features/vet/vetSettingsApi.ts
import { baseApi } from "@/redux/hooks/baseApi";
import {
  VeterinarianProfileResponse,
  OperatingScheduleResponse,
  OperatingScheduleUpdateRequest,
  NotificationSettingsResponse,
  NotificationSettingsUpdateRequest,
  VetDocumentsResponse,
  VetDocumentUploadResponse,
  DeleteDocumentResponse,
} from "@/redux/types/vetSettings";

export const vetSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get current user profile (includes vet data) - Based on your response, this is /auth/me
    getVetProfile: builder.query<VeterinarianProfileResponse, void>({
      query: () => ({
        url: "/auth/profile",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),

    // Update veterinarian profile - This is PATCH /auth/veterinarian/profile
    updateVetProfile: builder.mutation<
      VeterinarianProfileResponse,
      FormData
    >({
      query: (formData) => ({
        url: "/auth/veterinarian/profile",
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: ["Profile"],
    }),

    // Get operating schedule - This is GET /auth/operating-schedule
    getOperatingSchedule: builder.query<OperatingScheduleResponse, void>({
      query: () => ({
        url: "/auth/operating-schedule",
        method: "GET",
      }),
      providesTags: ["OperatingSchedule"],
    }),

    // Update operating schedule - This is PATCH /auth/operating-schedule
    updateOperatingSchedule: builder.mutation<
      OperatingScheduleResponse,
      OperatingScheduleUpdateRequest
    >({
      query: (data) => ({
        url: "/auth/operating-schedule",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["OperatingSchedule"],
    }),

    // Get notification settings - This is GET /auth/notification-setting
    getNotificationSettings: builder.query<NotificationSettingsResponse, void>({
      query: () => ({
        url: "/auth/notification-setting",
        method: "GET",
      }),
      providesTags: ["Notification"],
    }),

    // Update notification settings - This is PATCH /auth/notification-setting
    updateNotificationSettings: builder.mutation<
      NotificationSettingsResponse,
      NotificationSettingsUpdateRequest
    >({
      query: (data) => ({
        url: "/auth/notification-setting",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Notification"],
    }),

    // Get vet documents - This is GET /vet/vet/me/document
    getVetDocuments: builder.query<VetDocumentsResponse, void>({
      query: () => ({
        url: "/vet/vet/me/document",
        method: "GET",
      }),
      providesTags: ["VetDocuments"],
    }),

    // Upload vet document - This is POST /vet/vet/me/document
    uploadVetDocument: builder.mutation<
      VetDocumentUploadResponse,
      FormData
    >({
      query: (formData) => ({
        url: "/vet/vet/me/document",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["VetDocuments"],
    }),

    // Delete vet document - This is DELETE /vet/vet/document/{documentId}
    deleteVetDocument: builder.mutation<DeleteDocumentResponse, string>({
      query: (documentId) => ({
        url: `/vet/vet/document/${documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["VetDocuments"],
    }),
  }),
});

export const {
  useGetVetProfileQuery,
  useUpdateVetProfileMutation,
  useGetOperatingScheduleQuery,
  useUpdateOperatingScheduleMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
  useGetVetDocumentsQuery,
  useUploadVetDocumentMutation,
  useDeleteVetDocumentMutation,
} = vetSettingsApi;







// // src/redux/features/vet/vetSettingsApi.ts
// import { baseApi } from "@/redux/hooks/baseApi";
// import { DeleteDocumentResponse, NotificationSettingsResponse, NotificationSettingsUpdateRequest, OperatingScheduleResponse, OperatingScheduleUpdateRequest, VetDocumentsResponse, VetDocumentUploadRequest, VetDocumentUploadResponse, VeterinarianProfileResponse, VeterinarianProfileUpdateRequest } from "@/redux/types/vetSettings";


// export const vetSettingsApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     // Get veterinarian profile
//     getVetProfile: builder.query<VeterinarianProfileResponse, void>({
//       query: () => ({
//         url: "/auth/veterinarian/profile",
//         method: "GET",
//       }),
//       providesTags: ["Vet", "Profile"],
//     }),

//     // Update veterinarian profile
//     updateVetProfile: builder.mutation<
//       VeterinarianProfileResponse,
//       VeterinarianProfileUpdateRequest
//     >({
//       query: (data) => {
//         const formData = new FormData();
        
//         if (data.name) formData.append("name", data.name);
//         if (data.phone) formData.append("phone", data.phone);
//         if (data.license) formData.append("license", data.license);
//         if (data.description) formData.append("description", data.description);
//         if (data.image) formData.append("image", data.image);

//         return {
//           url: "/auth/veterinarian/profile",
//           method: "PATCH",
//           body: formData,
//           formData: true,
//         };
//       },
//       invalidatesTags: ["Vet", "Profile"],
//     }),

//     // Get operating schedule
//     getOperatingSchedule: builder.query<OperatingScheduleResponse, void>({
//       query: () => ({
//         url: "/auth/operating-schedule",
//         method: "GET",
//       }),
//       providesTags: ["Vet"],
//     }),

//     // Update operating schedule
//     updateOperatingSchedule: builder.mutation<
//       { success: boolean; message: string; data: null },
//       OperatingScheduleUpdateRequest
//     >({
//       query: (data) => ({
//         url: "/auth/operating-schedule",
//         method: "PATCH",
//         body: data,
//       }),
//       invalidatesTags: ["Vet"],
//     }),

//     // Get notification settings
//     getNotificationSettings: builder.query<NotificationSettingsResponse, void>({
//       query: () => ({
//         url: "/auth/notification-setting",
//         method: "GET",
//       }),
//       providesTags: ["Notification"],
//     }),

//     // Update notification settings
//     updateNotificationSettings: builder.mutation<
//       NotificationSettingsResponse,
//       NotificationSettingsUpdateRequest
//     >({
//       query: (data) => ({
//         url: "/auth/notification-setting",
//         method: "PATCH",
//         body: data,
//       }),
//       invalidatesTags: ["Notification"],
//     }),

//     // Get vet documents
//     getVetDocuments: builder.query<VetDocumentsResponse, void>({
//       query: () => ({
//         url: "/vet/vet/me/document",
//         method: "GET",
//       }),
//       providesTags: ["Vet"],
//     }),

//     // Upload vet document
//     uploadVetDocument: builder.mutation<
//       VetDocumentUploadResponse,
//       VetDocumentUploadRequest
//     >({
//       query: (data) => {
//         const formData = new FormData();
//         formData.append("name", data.name);
//         formData.append("type", data.type);
//         formData.append("document", data.document);

//         return {
//           url: "/vet/vet/me/document",
//           method: "POST",
//           body: formData,
//           formData: true,
//         };
//       },
//       invalidatesTags: ["Vet"],
//     }),

//     // Delete vet document
//     deleteVetDocument: builder.mutation<DeleteDocumentResponse, string>({
//       query: (documentId) => ({
//         url: `/vet/vet/document/${documentId}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["Vet"],
//     }),
//   }),
// });

// export const {
//   useGetVetProfileQuery,
//   useUpdateVetProfileMutation,
//   useGetOperatingScheduleQuery,
//   useUpdateOperatingScheduleMutation,
//   useGetNotificationSettingsQuery,
//   useUpdateNotificationSettingsMutation,
//   useGetVetDocumentsQuery,
//   useUploadVetDocumentMutation,
//   useDeleteVetDocumentMutation,
// } = vetSettingsApi;


