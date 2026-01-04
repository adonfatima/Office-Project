/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/features/shelter/shelterSettingsApi.ts
import { baseApi } from "@/redux/hooks/baseApi";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "SHELTER_ADMIN" | "MANAGER";
  status: string;
  isVerified: boolean;
  lastLoginAt: string | null;
  lastActiveAt: string | null;
  profilePictureId: string | null;
  profilePictureUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface InviteTeamMemberRequest {
  name: string;
  email: string;
  role: "MANAGER" | "SHELTER_ADMIN";
}

export interface UpdateMemberRoleRequest {
  role: "SHELTER_ADMIN" | "MANAGER";
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
    isVerified: boolean;
    lastLoginAt: string;
    lastActiveAt: string;
    profilePictureId: string | null;
    profilePictureUrl: string | null;
    createdAt: string;
    updatedAt: string;
    roleData: {
      shelterId: string;
      name: string;
      address: string | null;
      phone: string | null;
      description: string | null;
      startTime: string;
      endTime: string;
      workingDays: string[];
      status: string;
      logoId?: string | null;
      logoUrl?: string | null;
    };
    isApproved: boolean;
  };
}

export interface UpdateShelterProfileResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
    address: string | null;
    phone: string | null;
    description: string | null;
    logoId: string | null;
    logoUrl: string | null;
    startTime: string;
    endTime: string;
    workingDays: string[];
    status: string;
    createdAt: string;
    updatedAt: string;
    logo: any | null;
  };
}

export interface OperatingScheduleResponse {
  success: boolean;
  message: string;
  data: {
    startTime: string;
    endTime: string;
    workingDays: string;
  };
}

export interface UpdateOperatingScheduleRequest {
  startTime: string;
  endTime: string;
  workingDays: string;
}

export interface NotificationSettingsResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    userId: string;
    emailNotifications: boolean;
    smsNotifications: boolean;
    certificateNotifications: boolean;
    appointmentNotifications: boolean;
    tripNotifications?: boolean;
    paymentNotifications?: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

export interface UpdateNotificationSettingsRequest {
  emailNotifications?: boolean;
  smsNotifications?: boolean;
  certificateNotifications?: boolean;
  appointmentNotifications?: boolean;
  tripNotifications?: boolean;
  paymentNotifications?: boolean;
}

export interface ShelterDocument {
  id: string;
  name: string;
  type: string;
  shelterId: string;
  documentId: string;
  documentUrl: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  document?: {
    id: string;
    filename: string;
    originalFilename: string;
    path: string;
    url: string;
    fileType: string;
    mimeType: string;
    size: number;
    createdAt: string;
    updatedAt: string;
  };
}

export interface ShelterDocumentsResponse {
  success: boolean;
  message: string;
  data: {
    shelterStatus: string;
    shelterStatusDescription: string;
    documents: ShelterDocument[];
  };
}

export interface UploadDocumentResponse {
  success: boolean;
  message: string;
  data: ShelterDocument;
}

export interface SingleDocumentResponse {
  success: boolean;
  message: string;
  data: {
    documentId: string;
    fileId: string;
    url: string;
    name: string;
    type: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    mimeType: string;
    size: number;
    originalName: string;
  };
}

export const shelterSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get User Profile
    getUserProfile: builder.query<ProfileResponse, void>({
      query: () => ({
        url: "/auth/profile",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),

    // Update Shelter Profile
    updateShelterProfileNow: builder.mutation<
      UpdateShelterProfileResponse,
      FormData
    >({
      query: (formData) => ({
        url: "/auth/shelter/profile",
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: ["Profile"],
    }),

    // Get Operating Schedule
    getOperatingSchedule: builder.query<OperatingScheduleResponse, void>({
      query: () => ({
        url: "/auth/operating-schedule",
        method: "GET",
      }),
      providesTags: ["OperatingSchedule"],
    }),

    // Update Operating Schedule
    updateOperatingSchedule: builder.mutation<
      OperatingScheduleResponse,
      UpdateOperatingScheduleRequest
    >({
      query: (data) => ({
        url: "/auth/operating-schedule",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["OperatingSchedule"],
    }),

    // Get Notification Settings
    getNotificationSettings: builder.query<NotificationSettingsResponse, void>({
      query: () => ({
        url: "/auth/notification-setting",
        method: "GET",
      }),
      providesTags: ["NotificationSettings"],
    }),

    // Update Notification Settings
    updateNotificationSettings: builder.mutation<
      NotificationSettingsResponse,
      UpdateNotificationSettingsRequest
    >({
      query: (data) => ({
        url: "/auth/notification-setting",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["NotificationSettings"],
    }),

    // Get Shelter Documents
    getShelterDocuments: builder.query<ShelterDocumentsResponse, void>({
      query: () => ({
        url: "/shelter/shelter/me/document",
        method: "GET",
      }),
      providesTags: ["ShelterDocuments"],
    }),

    // Upload Document
    uploadDocument: builder.mutation<UploadDocumentResponse, FormData>({
      query: (formData) => ({
        url: "/shelter/shelter/me/document",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["ShelterDocuments"],
    }),

    // Get Single Document
    getSingleDocument: builder.query<
      SingleDocumentResponse,
      { documentId: string }
    >({
      query: ({ documentId }) => ({
        url: `/shelter/shelter/document/${documentId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, { documentId }) => [
        { type: "ShelterDocuments", id: documentId },
      ],
    }),

    // Delete Document
    deleteDocument: builder.mutation<
      { success: boolean; message: string; data: null },
      { documentId: string }
    >({
      query: ({ documentId }) => ({
        url: `/shelter/shelter/document/${documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ShelterDocuments"],
    }),

    // Team Management
    getTeamMembers: builder.query<
      { success: boolean; message: string; data: TeamMember[] },
      void
    >({
      query: () => ({
        url: "/auth/shelter/team",
        method: "GET",
      }),
      providesTags: ["TeamMembers"],
    }),

    inviteTeamMember: builder.mutation<
      { success: boolean; message: string; data: TeamMember },
      InviteTeamMemberRequest
    >({
      query: (data) => ({
        url: "/auth/shelter/team/invite",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["TeamMembers"],
    }),

    updateMemberRole: builder.mutation<
      { success: boolean; message: string; data: TeamMember },
      { id: string; role: string }
    >({
      query: ({ id, role }) => ({
        url: `/auth/shelter/team/${id}/role?role=${role}`,
        method: "PATCH",
      }),
      invalidatesTags: ["TeamMembers"],
    }),

    removeTeamMember: builder.mutation<
      { success: boolean; message: string; data: { id: string } },
      { id: string }
    >({
      query: ({ id }) => ({
        url: `/auth/shelter/team/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["TeamMembers"],
    }),
  }),
});

export const {
  useGetUserProfileQuery,
  useUpdateShelterProfileNowMutation,
  useGetOperatingScheduleQuery,
  useUpdateOperatingScheduleMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
  useGetShelterDocumentsQuery,
  useUploadDocumentMutation,
  useGetSingleDocumentQuery,
  useDeleteDocumentMutation,
  useGetTeamMembersQuery,
  useInviteTeamMemberMutation,
  useUpdateMemberRoleMutation,
  useRemoveTeamMemberMutation,
} = shelterSettingsApi;
