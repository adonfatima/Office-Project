
// Veterinarian Profile Types
export interface VeterinarianProfile {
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
  phone?: string;
  license?: string;
  description?: string;
}

export interface VeterinarianProfileUpdateRequest {
  name?: string;
  image?: File | null;
  phone?: string;
  license?: string;
  description?: string;
}

export interface VeterinarianProfileResponse {
  success: boolean;
  message: string;
  data: VeterinarianProfile;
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

export interface OperatingScheduleUpdateRequest {
  startTime: string;
  endTime: string;
  workingDays: string;
}

// Notification Settings Types
export interface NotificationSettings {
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
}

export interface NotificationSettingsResponse {
  success: boolean;
  message: string;
  data: NotificationSettings;
}

export interface NotificationSettingsUpdateRequest {
  emailNotifications: boolean;
  smsNotifications: boolean;
  certificateNotifications: boolean;
  appointmentNotifications: boolean;
  tripNotifications?: boolean;
  paymentNotifications?: boolean;
}

// Vet Documents Types
export interface VetDocument {
  documentId: string;
  fileId: string;
  url: string;
  name: string;
  type: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  mimeType: string;
  size: number;
  originalName: string;
}

export interface VetDocumentsResponse {
  success: boolean;
  message: string;
  data: {
    vetStatus: string;
    vetStatusDescription: string;
    documents: VetDocument[];
  };
}

export interface VetDocumentUploadRequest {
  name: string;
  type: string;
  document: File;
}

export interface VetDocumentUploadResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
    type: string;
    vetId: string;
    documentId: string;
    documentUrl: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    document: {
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
  };
}

export interface DeleteDocumentResponse {
  success: boolean;
  message: string;
  data: null;
}

// Redux State Types
export interface VetSettingsState {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filters?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  selectedVet?: any;
  profile: VeterinarianProfile | null;
  operatingSchedule: OperatingSchedule | null;
  notificationSettings: NotificationSettings | null;
  documents: VetDocument[];
  vetStatus: string;
  vetStatusDescription: string;
  loading: boolean;
  error: string | null;
}






// export interface VetProfile {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
//   status: string;
//   isVerified: boolean;
//   lastLoginAt: string;
//   lastActiveAt: string;
//   profilePictureId: string | null;
//   profilePictureUrl: string | null;
//   phone?: string;
//   license?: string;
//   description?: string;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface OperatingSchedule {
//   startTime: string;
//   endTime: string;
//   workingDays: string;
// }

// export interface NotificationSettings {
//   id: string;
//   userId: string;
//   emailNotifications: boolean;
//   smsNotifications: boolean;
//   certificateNotifications: boolean;
//   appointmentNotifications: boolean;
//   tripNotifications: boolean;
//   paymentNotifications: boolean;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface VetDocument {
//   documentId: string;
//   fileId: string;
//   url: string;
//   name: string;
//   type: string;
//   status: 'PENDING' | 'APPROVED' | 'REJECTED';
//   createdAt: string;
//   updatedAt: string;
//   mimeType: string;
//   size: number;
//   originalName: string;
// }

// export interface VetDocumentsResponse {
//   vetStatus: string;
//   vetStatusDescription: string;
//   documents: VetDocument[];
// }

// export interface UpdateProfileData {
//   name?: string;
//   phone?: string;
//   license?: string;
//   description?: string;
//   image?: File;
// }

// export interface UploadDocumentData {
//   name: string;
//   type: string;
//   document: File;
// }

// export interface DocumentResponse {
//   id: string;
//   name: string;
//   type: string;
//   vetId: string;
//   documentId: string;
//   documentUrl: string;
//   status: string;
//   createdAt: string;
//   updatedAt: string;
//   document: {
//     id: string;
//     filename: string;
//     originalFilename: string;
//     path: string;
//     url: string;
//     fileType: string;
//     mimeType: string;
//     size: number;
//     createdAt: string;
//     updatedAt: string;
//   };
// }

// export interface ApiResponse<T> {
//   success: boolean;
//   message: string;
//   data: T;
// }