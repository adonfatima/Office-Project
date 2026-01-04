// User Profile Types
export type UserRole = "MANAGER" | "SHELTER_ADMIN";

export interface ShelterRoleData {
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
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
   role: UserRole;
  status: string;
  isVerified: boolean;
  lastLoginAt: string;
  lastActiveAt: string;
  profilePictureId: string | null;
  profilePictureUrl: string | null;
  createdAt: string;
  updatedAt: string;
  roleData: ShelterRoleData;
  isApproved: boolean;
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: UserProfile;
}

// Update Profile Types
export interface UpdateShelterProfileRequest {
  name?: string;
  address?: string;
  phone?: string;
  description?: string;
  file?: File | string;
}

export interface UpdateShelterProfileResponse {
  success: boolean;
  message: string;
  data: ShelterRoleData;
}
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

// Operating Schedule Types
export interface OperatingSchedule {
  startTime: string;
  endTime: string;
  workingDays: string;
}

export interface OperatingScheduleResponse {
  success: boolean;
  message: string;
  data: OperatingSchedule;
}

export interface UpdateOperatingScheduleRequest {
  startTime: string;
  endTime: string;
  workingDays: string;
}

export interface UpdateOperatingScheduleResponse {
  success: boolean;
  message: string;
  data: null;
}

// Notification Settings Types
export interface NotificationSettings {
  id: string;
  userId: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  certificateNotifications: string;
  appointmentNotifications: string;
  tripNotifications?: boolean;
  paymentNotifications?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationSettingsResponse {
  success: boolean;
  message: string;
  data: NotificationSettings;
}

export interface UpdateNotificationSettingsRequest {
  emailNotifications: boolean;
  smsNotifications: boolean;
  certificateNotifications: boolean;
  appointmentNotifications: boolean;
  tripNotifications?: boolean;
  paymentNotifications?: boolean;
}

// Document Types
export interface DocumentFile {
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
}

export interface ShelterDocument {
  id: string;
  name: string;
  type: string;
  shelterId: string;
  documentId: string;
  documentUrl: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  document?: DocumentFile;
}

export interface ShelterDocumentsList {
  shelterStatus: string;
  shelterStatusDescription: string;
  documents: ShelterDocument[];
}

export interface ShelterDocumentsResponse {
  success: boolean;
  message: string;
  data: ShelterDocumentsList;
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

export interface UploadDocumentRequest {
  name: string;
  type: string;
  document: File;
}

export interface UploadDocumentResponse {
  success: boolean;
  message: string;
  data: ShelterDocument;
}

export interface DeleteDocumentResponse {
  success: boolean;
  message: string;
  data: null;
}

// Team Member Types (Static for now)
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

// Redux State Types
export interface ShelterSettingsState {
  profile: UserProfile | null;
  operatingSchedule: OperatingSchedule | null;
  notificationSettings: NotificationSettings | null;
  documents: ShelterDocument[];
  shelterStatus: string;
  shelterStatusDescription: string;
  teamMembers: TeamMember[];
  loading: {
    profile: boolean;
    schedule: boolean;
    notifications: boolean;
    documents: boolean;
    upload: boolean;
  };
  error: string | null;
}