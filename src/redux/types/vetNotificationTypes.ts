/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/types/vetNotificationTypes.ts

export interface VetNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  meta: {
    others: {
      [key: string]: any;
      vetId?: string;
      driverId?: string | null;
      shelterId?: string;
      animalName?: string;
      documentName?: string;
      documentType?: string;
    };
    recordId: string;
    recordType: string;
    performedBy: string;
  };
  read: boolean;
  createdAt: string;
}

export interface VetNotificationResponse {
  success: boolean;
  message: string;
  data: VetNotification[];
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
}

export interface NotificationStats {
  unreadCount: number;
  totalCount: number;
}