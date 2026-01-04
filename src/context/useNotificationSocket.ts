import { useContext } from "react";
import { NotificationSocketContext } from "./NotificationSocketContextValue";

export const useNotificationSocket = () => {
  const context = useContext(NotificationSocketContext);
  if (!context) {
    throw new Error(
      "useNotificationSocket must be used within a NotificationSocketProvider"
    );
  }
  return context;
};
