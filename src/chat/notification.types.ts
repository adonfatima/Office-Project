/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  meta: {
    others?: Record<string, any>;
    recordId: string;
    recordType: string;
    performedBy: string;
  };
  read: boolean;
  createdAt: string;
}

export interface NotificationResponse {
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
