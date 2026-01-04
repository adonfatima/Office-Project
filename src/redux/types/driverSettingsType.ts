export interface DriverProfile {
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
  roleData: DriverRoleData;
  isApproved: boolean;
}

export interface DriverRoleData {
  driverId: string;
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
  needsDriverLicense: boolean;
  driverLicense: DriverDocument;
  needsVehicleRegistration: boolean;
  vehicleRegistration: DriverDocument;
  needsTransportCertificate: boolean;
  transportCertificate: DriverDocument;
  status: string;
}

export interface DriverDocument {
  type: string;
  id: string | null;
  url: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED";
  uploadedAt: string | null;
  documentType: string | null;
  filename?: string;
  originalFilename?: string;
  path?: string;
  fileType?: string;
  mimeType?: string;
  size?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface DriverDocumentsResponse {
  needsDriverLicense: boolean;
  driverLicense: DriverDocument;
  needsVehicleRegistration: boolean;
  vehicleRegistration: DriverDocument;
  needsTransportCertificate: boolean;
  transportCertificate: DriverDocument;
}

export interface OperatingSchedule {
  startTime: string;
  endTime: string;
  workingDays: string;
}

export interface NotificationSettings {
  id: string;
  userId: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  createdAt: string;
  updatedAt: string;
  tripNotifications: boolean;
  paymentNotifications: boolean;
  certificateNotifications?: boolean;
  appointmentNotifications?: boolean;
}

export interface UpdateDriverProfileData {
  name?: string;
  phone?: string;
  state?: string;
  address?: string;
  vehicleType?: string;
  vehicleCapacity?: number;
  yearsOfExperience?: number;
  previousExperience?: string;
  image?: File;
}

export interface UpdateOperatingScheduleData {
  startTime: string;
  endTime: string;
  workingDays: string;
}

export interface UpdateNotificationSettingsData {
  emailNotifications: boolean;
  smsNotifications: boolean;
  tripNotifications: boolean;
  paymentNotifications: boolean;
  certificateNotifications?: boolean;
  appointmentNotifications?: boolean;
}

export interface UploadDocumentData {
  name?: string;
  type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE";
  document: File;
}

export interface DriverSettingsState {
  profile: DriverProfile | null;
  operatingSchedule: OperatingSchedule | null;
  notificationSettings: NotificationSettings | null;
  documents: DriverDocumentsResponse | null;
  loading: boolean;
  error: string | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

