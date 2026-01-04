import React, { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import Cookies from "js-cookie";
import { SocketContext } from "./SocketContextValue";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCurrentToken } from "@/redux/features/auth/authSlice";

interface SocketProviderProps {
  children: React.ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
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
    } catch (e) {
      console.warn("Invalid API URL", apiUrl, e);
    }

    const newSocket = io(`${socketUrl}/chat`, {
      auth: {
        token,
      },
      transports: ["websocket"],
      withCredentials: true,
    });

    newSocket.on("connect", () => {
      console.log("Socket connected:", newSocket.id);
      setIsConnected(true);
    });

    newSocket.on("disconnect", () => {
      console.log("Socket disconnected");
      setIsConnected(false);
    });

    newSocket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
      setIsConnected(false);
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [token]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};
