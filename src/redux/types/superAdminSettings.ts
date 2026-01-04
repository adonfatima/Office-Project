
// types/superAdminSettings.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  isVerified: boolean;
  lastLoginAt: string | null;
  lastActiveAt: string | null;
  profilePictureId: string | null;
  profilePictureUrl: string | null;
  createdAt: string;
  updatedAt: string;
  roleData: any | null;
  isApproved: boolean;
  password?: string;
  shelterAdminOfId?: string | null;
  managerOfId?: string | null;
}

export interface AdminUser extends UserProfile {
  password?: string;
  shelterAdminOfId?: string | null;
  managerOfId?: string | null;
}

export interface AdminInvitePayload {
  name: string;
  email: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
}

export interface UpdateRolePayload {
  id: string;
  role: string;
}

export interface DeleteAdminPayload {
  id: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AdminListResponse {
  success: boolean;
  message: string;
  data: AdminUser[];
}

export interface ProfileFormData {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  description?: string;
}

export interface NotificationSettings {
  id?: string;
  userId?: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  certificateNotifications?: boolean;
  appointmentNotifications?: boolean;
  tripNotifications?: boolean;
  paymentNotifications?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
// export interface UserProfile {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
//   status: string;
//   isVerified: boolean;
//   lastLoginAt: string | null;
//   lastActiveAt: string | null;
//   profilePictureId: string | null;
//   profilePictureUrl: string | null;
//   createdAt: string;
//   updatedAt: string;
//   roleData: any | null;
//   isApproved: boolean;
//   password?: string;
//   shelterAdminOfId?: string | null;
//   managerOfId?: string | null;
// }

// export interface AdminUser extends UserProfile {
//   password?: string;
//   shelterAdminOfId?: string | null;
//   managerOfId?: string | null;
// }

// export interface AdminInvitePayload {
//   name: string;
//   email: string;
//   role: 'ADMIN' | 'SUPER_ADMIN';
// }

// export interface UpdateRolePayload {
//   id: string;
//   role: string;
// }

// export interface DeleteAdminPayload {
//   id: string;
// }

// export interface ApiResponse<T> {
//   success: boolean;
//   message: string;
//   data: T;
// }

// export interface AdminListResponse {
//   success: boolean;
//   message: string;
//   data: AdminUser[];
// }

// export interface ProfileFormData {
//   name: string;
//   email: string;
//   phone?: string;
//   address?: string;
//   description?: string;
// }