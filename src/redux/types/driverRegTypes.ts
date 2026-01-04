// src/types/driver.ts
export interface DriverRegistrationRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  state: string;
  vehicleType: string;
  licenseNumber: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
  previousExperience?: string;
  driverLicense: File;
  vehicleRegistration: File;
  transportCertificate: File;
}

export interface DriverDocument {
  id: string;
  url: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export interface DriverProfile {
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
  driverLicense: DriverDocument;
  vehicleRegistration: DriverDocument;
  transportCertificate: DriverDocument;
  status: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE";
  currentLatitude: number | null;
  currentLongitude: number | null;
  lastLocationPing: string | null;
  stripeAccountId: string | null;
  onboardingStatus: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
  payoutEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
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
}

export interface DriverRegistrationResponse {
  success: boolean;
  message: string;
  data: {
    driver: DriverProfile;
    user: UserProfile;
  };
}