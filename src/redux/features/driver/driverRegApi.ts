// src/redux/features/driver/driverRegApi.ts
import { baseApi } from "@/redux/hooks/baseApi";

// interface DriverRegistrationData {
//   email: string;
//   password: string;
//   name: string;
//   phone: string;
//   address: string;
//   state: string;
//   vehicleType: string;
//   licenseNumber: string;
//   vehicleCapacity: number;
//   yearsOfExperience: number;
//   previousExperience?: string;
// }

// interface DocumentData {
//   driverLicense: File;
//   vehicleRegistration: File;
//   transportCertificate: File;
// }

interface DriverRegistrationResponse {
  success: boolean;
  message: string;
  data: {
    driver: {
      id: string;
      userId: string;
      phone: string;
      state: string;
      address: string;
      vehicleType: string;
      vehicleCapacity: number;
      yearsOfExperience: number;
      previousExperience: string;
      startTime: string;
      endTime: string;
      workingDays: string[];
      driverLicenseId: string;
      driverLicenseUrl: string;
      driverLicenseStatus: "PENDING" | "APPROVED" | "REJECTED";
      vehicleRegistrationId: string;
      vehicleRegistrationUrl: string;
      vehicleRegistrationStatus: "PENDING" | "APPROVED" | "REJECTED";
      transportCertificateId: string;
      transportCertificateUrl: string;
      transportCertificateStatus: "PENDING" | "APPROVED" | "REJECTED";
      status: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE";
      currentLatitude: number | null;
      currentLongitude: number | null;
      lastLocationPing: string | null;
      stripeAccountId: string | null;
      onboardingStatus: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
      payoutEnabled: boolean;
      createdAt: string;
      updatedAt: string;
    };
    user: {
      id: string;
      name: string;
      email: string;
      role: "DRIVER" | "ADMIN" | "VET" | "SHELTER";
      status: "ACTIVE" | "INACTIVE" | "PENDING";
      isVerified: boolean;
      lastLoginAt: string | null;
      lastActiveAt: string | null;
      profilePictureId: string | null;
      profilePictureUrl: string | null;
      createdAt: string;
      updatedAt: string;
    };
  };
}

export const driverRegApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    registerDriver: builder.mutation<DriverRegistrationResponse, FormData>({
      query: (formData) => ({
        url: "/auth/driver/register",
        method: "POST",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
      invalidatesTags: ["Driver"],
    }),

    getDriverStatus: builder.query({
      query: (driverId: string) => ({
        url: `/driver/driver/${driverId}`,
        method: "GET",
      }),
      providesTags: ["Driver"],
    }),

    uploadDocument: builder.mutation({
      query: ({ driverId, documentType, file }: { driverId: string; documentType: string; file: File }) => {
        const formData = new FormData();
        formData.append("file", file);
        return {
          url: `/drivers/${driverId}/documents/${documentType}`,
          method: "POST",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        };
      },
      invalidatesTags: ["Driver"],
    }),
  }),
});

export const {
  useRegisterDriverMutation,
  useGetDriverStatusQuery,
  useUploadDocumentMutation,
} = driverRegApi;