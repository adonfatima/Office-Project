/* eslint-disable @typescript-eslint/no-explicit-any */
// /redux/types/driver.ts

export interface ApiResponse {
  success: boolean;
  message: string;
  data: any;
}

export interface Metadata {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface DriversResponse {
  success: boolean;
  message: string;
  data: Driver[];
  metadata: Metadata;
}

export interface Driver {
  driverId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  vehicleType: string;
  address: string;
  status: string;
  state: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
  driverLicense?: {
    url: string;
    status: string;
    documentType: string;
    uploadedAt: string;
  };
  vehicleRegistration?: {
    url: string;
    status: string;
    documentType: string;
    uploadedAt: string;
  };
  transportCertificate?: {
    url: string;
    status: string;
    documentType: string;
    uploadedAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface DriverFilterParams {
  page?: number;
  limit?: number;
  status?: "ALL" | "PENDING" | "APPROVED" | "REJECTED";
  search?: string;
}

export interface ApproveDriverPayload {
  driverId: string;
  approved: boolean;
}

export interface ApproveDocumentPayload {
  driverId: string;
  type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE";
  approved: boolean;
}

export interface DeleteDriverPayload {
  driverId: string;
}

export interface DriverState {
  drivers: Driver[];
  loading: boolean;
  error: string | null;
  totalDrivers: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

export interface DriverStatsResponse {
  success: boolean;
  message: string;
  data: {
    todaysTrips: {
      total: number;
      label: string;
    };
    totalTrips: {
      total: number;
      moreThanLastMonth: string;
      label: string;
    };
    completedTrips: {
      total: number;
      moreThanLastMonth: string;
      label: string;
    };
    totalAnimalRescued: {
      total: number;
      moreThanLastMonth: string;
      label: string;
    };
    totalEarning: {
      total: number;
      moreThanLastMonth: string;
      label: string;
    };
  };
}
// /* eslint-disable @typescript-eslint/no-explicit-any */
// export interface DriverLicense {
//     id: string;
//     url: string;
//     status: "PENDING" | "APPROVED" | "REJECTED";
//     uploadedAt: string;
//     documentType: string;
// }

// export interface VehicleRegistration {
//     id: string;
//     url: string;
//     status: "PENDING" | "APPROVED" | "REJECTED";
//     uploadedAt: string;
//     documentType: string;
// }

// export interface TransportCertificate {
//     id: string;
//     url: string;
//     status: "PENDING" | "APPROVED" | "REJECTED";
//     uploadedAt: string;
//     documentType: string;
// }

// export interface Driver {
//     driverId: string;
//     userId: string;
//     userName: string;
//     userEmail: string;
//     userRole: string;
//     profilePictureUrl: string | null;
//     userPhone: string;
//     state: string;
//     address: string;
//     vehicleType: string;
//     vehicleCapacity: number;
//     yearsOfExperience: number;
//     previousExperience: string;
//     startTime: string;
//     endTime: string;
//     status: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE" | "INACTIVE";
//     createdAt: string;
//     updatedAt: string;
//     needsDriverLicense: boolean;
//     driverLicense: DriverLicense | null;
//     needsVehicleRegistration: boolean;
//     vehicleRegistration: VehicleRegistration | null;
//     needsTransportCertificate: boolean;
//     transportCertificate: TransportCertificate | null;
// }

// export interface DriversResponse {
//     success: boolean;
//     message: string;
//     data: Driver[];
//     metadata: {
//         page: number;
//         limit: number;
//         total: number;
//         totalPage: number;
//     };
// }

// export interface ApiResponse {
//     success: boolean;
//     message: string;
//     data: any | null;
// }

// export interface ApproveDriverPayload {
//     driverId: string;
//     approved: boolean;
// }

// export interface ApproveDocumentPayload {
//     driverId: string;
//     type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE";
//     approved: boolean;
// }

// export interface DeleteDriverPayload {
//     driverId: string;
// }

// export interface DriverState {
//     drivers: Driver[];
//     loading: boolean;
//     error: string | null;
//     totalDrivers: number;
//     currentPage: number;
//     totalPages: number;
//     limit: number;
// }

// export interface DriverFilterParams {
//     page?: number;
//     limit?: number;
//     status?: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE" | "INACTIVE" | "ALL";
//     search?: string;
// }