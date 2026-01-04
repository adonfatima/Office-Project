/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { useNotificationSocket } from "@/context/useNotificationSocket";
import { EventsEnum } from "@/context/event-enum";
import { useAppDispatch } from "@/redux/hooks/redux-hook";
import { notificationApi } from "@/redux/features/notification/notificationApi";
import { Notification } from "@/chat/notification.types";

/**
 * A headless component that listens for socket notifications
 * and updates the RTK Query cache.
 */
const NotificationSocketListener: React.FC = () => {
  const { socket, isConnected } = useNotificationSocket();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (socket && isConnected) {
      console.log("Registering notification socket listener...");

      const handleNewNotification = (payload: any) => {
        console.log("Received new notification via socket:", payload);

        const notification: Notification = {
          ...payload,
          id: payload.notificationId || payload.id, // Map backend notificationId to id
          read: false,
        };

        // Update the getNotifications cache manually
        dispatch(
          notificationApi.util.updateQueryData(
            "getNotifications" as any,
            { page: 1, limit: 10 },
            (draft: any) => {
              if (draft && draft.data) {
                // Check if notification already exists to avoid duplicates
                if (!draft.data.find((n: any) => n.id === notification.id)) {
                  draft.data.unshift(notification);
                  // Optionally update metadata total
                  if (draft.metadata) {
                    draft.metadata.total += 1;
                  }
                }
              }
            }
          )
        );
      };

      socket.on(EventsEnum.NOTIFICATION, handleNewNotification);

      return () => {
        socket.off(EventsEnum.NOTIFICATION, handleNewNotification);
      };
    }
  }, [socket, isConnected, dispatch]);

  return null; // Headless component
};

export default NotificationSocketListener;
