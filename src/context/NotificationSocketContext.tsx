import { useEffect, useState, useCallback, useContext } from "react";
import { io, Socket } from "socket.io-client";
import Cookies from "js-cookie";
import { NotificationSocketContext } from "./NotificationSocketContextValue";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCurrentToken } from "@/redux/features/auth/authSlice";
import { EventsEnum } from "./event-enum";
import { NotificationPayload, TransportLiveData } from "./socket-types";
import { toast } from "sonner"; // Assuming sonner or similar is used for notifications

interface NotificationSocketProviderProps {
  children: React.ReactNode;
}

export const NotificationSocketProvider: React.FC<
  NotificationSocketProviderProps
> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [notifications, setNotifications] = useState<NotificationPayload[]>([]);
  const [transportLiveData, setTransportLiveData] = useState<TransportLiveData | null>(null);

  const token = useAppSelector(useCurrentToken) || Cookies.get("token");

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_ENDPOINT;

    if (!token || !apiUrl) {
      setSocket(null);
      setIsConnected(false);
      return;
    }

    let socketUrl = apiUrl;
    try {
      const url = new URL(apiUrl);
      socketUrl = url.origin;
    } catch {
      // Fallback if URL parsing fails
    }

    const newSocket = io(`${socketUrl}/queue`, {
      auth: { token },
      transports: ["websocket"],
      withCredentials: true,
    });

    newSocket.on("connect", () => {
      console.log("Queue socket connected:", newSocket.id);
      setIsConnected(true);
    });

    newSocket.on("disconnect", () => {
      console.log("Queue socket disconnected");
      setIsConnected(false);
    });

    newSocket.on("error", (error) => {
      console.error("Socket error:", error);
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [token]);

  // 🔥 LISTEN for tracking updates
  useEffect(() => {
    if (!socket) return;

    const trackingHandler = (response: any) => {
      console.log("LIVE TRACKING UPDATE RECEIVED:", response);

      if (response && response.success && response.data) {
        setTransportLiveData(response.data);
      } else if (response && (response.transportId || response.animalId)) {
        // Fallback for any raw data emissions
        setTransportLiveData(response);
      }
    };

    const notificationHandler = (payload: NotificationPayload) => {
      console.log("NEW NOTIFICATION:", payload);
      setNotifications((prev) => [payload, ...prev]);

      // Show a toast for the new notification
      toast(payload.title, {
        description: payload.message,
      });
    };

    socket.on(EventsEnum.TRANSPORT_TRACKING_DATA, trackingHandler);
    socket.on(EventsEnum.NOTIFICATION, notificationHandler);
    socket.on(EventsEnum.MESSAGES, notificationHandler);
    socket.on(EventsEnum.GENERIC, notificationHandler);

    return () => {
      socket.off(EventsEnum.TRANSPORT_TRACKING_DATA, trackingHandler);
      socket.off(EventsEnum.NOTIFICATION, notificationHandler);
      socket.off(EventsEnum.MESSAGES, notificationHandler);
      socket.off(EventsEnum.GENERIC, notificationHandler);
    };
  }, [socket]);

  // === Transport Tracking Functions ===

  const joinTransportTracking = useCallback((transportId: string) => {
    if (!socket) return;
    socket.emit(EventsEnum.TRANSPORT_JOIN_TRACKING, { transportId });
  }, [socket]);

  const leaveTransportTracking = useCallback((transportId: string) => {
    if (!socket) return;
    socket.emit(EventsEnum.TRANSPORT_LEAVE_TRACKING, { transportId });
    setTransportLiveData(null);
  }, [socket]);

  const getLiveTransportData = useCallback((transportId: string) => {
    if (!socket) return;
    socket.emit(
      EventsEnum.TRANSPORT_GET_LIVE_DATA,
      { transportId },
      (response: any) => {
        console.log("INITIAL LIVE DATA RESPONSE:", response);
        if (response && response.success && response.data) {
          setTransportLiveData(response.data);
        } else if (response && (response.transportId || response.animalId)) {
          setTransportLiveData(response);
        }
      }
    );
  }, [socket]);

  const updateTransportLocation = useCallback(
    (data: {
      transportId: string;
      latitude: number;
      longitude: number;
      heading?: number;
      speed?: number;
    }) => {
      if (!socket) return;
      console.log("SENDING TRANSPORT LOCATION UPDATE:", data);
      socket.emit(EventsEnum.TRANSPORT_LOCATION_UPDATE, data);
    },
    [socket]
  );

  const updateDriverGenericLocation = useCallback(
    (data: {
      latitude: number;
      longitude: number;
      heading?: number;
      speed?: number;
      accuracy?: number;
    }) => {
      if (!socket) return;
      console.log("SENDING DRIVER GENERIC LOCATION UPDATE:", data);
      socket.emit(EventsEnum.DRIVER_LOCATION_UPDATE, data);
    },
    [socket]
  );

  // === Notification Functions ===

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const markAsRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.notificationId === notificationId ? { ...n, isRead: true } : n
      )
    );
  }, []);

  return (
    <NotificationSocketContext.Provider
      value={{
        socket,
        isConnected,
        notifications,
        setNotifications,
        clearNotifications,
        markAsRead,
        joinTransportTracking,
        leaveTransportTracking,
        getLiveTransportData,
        updateTransportLocation,
        updateDriverGenericLocation,
        transportLiveData,
      }}
    >
      {children}
    </NotificationSocketContext.Provider>
  );
};
export const useNotificationSocket = () => {
  const context = useContext(NotificationSocketContext);
  if (!context) {
    throw new Error(
      "useNotificationSocket must be used within a NotificationSocketProvider"
    );
  }
  return context;
};
