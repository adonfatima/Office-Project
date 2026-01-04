import { createContext, Dispatch, SetStateAction } from "react";
import { Socket } from "socket.io-client";
import { NotificationPayload, TransportLiveData } from "./socket-types";

export interface NotificationSocketContextType {
  socket: Socket | null;
  isConnected: boolean;

  // Notifications
  notifications: NotificationPayload[];
  setNotifications: Dispatch<SetStateAction<NotificationPayload[]>>;
  clearNotifications: () => void;
  markAsRead: (notificationId: string) => void;

  // Transport Tracking
  joinTransportTracking: (transportId: string) => void;
  leaveTransportTracking: (transportId: string) => void;
  getLiveTransportData: (transportId: string) => void;
  updateTransportLocation: (data: {
    transportId: string;
    latitude: number;
    longitude: number;
    heading?: number;
    speed?: number;
  }) => void;
  updateDriverGenericLocation: (data: {
    latitude: number;
    longitude: number;
    heading?: number;
    speed?: number;
    accuracy?: number;
  }) => void;
  transportLiveData: TransportLiveData | null;
}

export const NotificationSocketContext =
  createContext<NotificationSocketContextType>({
    socket: null,
    isConnected: false,
    notifications: [],
    setNotifications: () => { },
    clearNotifications: () => { },
    markAsRead: () => { },
    joinTransportTracking: () => { },
    leaveTransportTracking: () => { },
    getLiveTransportData: () => { },
    updateTransportLocation: () => { },
    updateDriverGenericLocation: () => { },
    transportLiveData: null,
  });
