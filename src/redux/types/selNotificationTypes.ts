/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/types/NotificationTypes.ts

export interface NotificationMeta {
  others: {
    approved?: boolean;
    shelterName?: string;
    newRole?: string;
    shelterId?: string;
    memberName?: string;
    memberEmail?: string;
    [key: string]: any;
  };
  recordId: string;
  recordType: string;
  performedBy: string;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  meta: NotificationMeta;
  read: boolean;
  createdAt: string;
  readAt: string ;

  notifications: Notification[];
  
}

export interface NotificationsResponse {
  success: boolean;
  message: string;
  data: Notification[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface MarkAsReadResponse {
  success: boolean;
  message: string;
  data: Notification;
}

export interface DeleteNotificationResponse {
  success: boolean;
  message: string;
  data: null;
}

export interface MarkAllAsReadResponse {
  success: boolean;
  message: string;
  data: {
    count: number;
  };
}

export interface NotificationsState {
  notifications: Notification[];
  loading: boolean;
  error: string | null;
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  } | null;
  unreadCount: number;
}

export interface NotificationFilters {
  page?: number;
  limit?: number;
  read?: boolean;
}