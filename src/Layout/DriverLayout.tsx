import React, { useEffect } from "react";
import DriverSidebar from "@/components/Driver/shared/DriverSidebar";
import BaseDashboardLayout from "./BaseDashboardLayout";
import { useNotificationSocket } from "@/context/useNotificationSocket";
import { toast } from "sonner";

const DriverLayout: React.FC = () => {
  const { updateDriverGenericLocation } = useNotificationSocket();

  useEffect(() => {
    const sendLocationUpdate = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude, heading, speed, accuracy } =
              position.coords;

            updateDriverGenericLocation({
              latitude,
              longitude,
              heading: heading ?? undefined,
              speed: speed ?? undefined,
              accuracy: accuracy ?? undefined,
            });

            console.log("📍 Generic driver location sent:", {
              latitude,
              longitude,
              heading,
            });
          },
          (error) => {
            console.error("Error getting location:", error);
            if (error.code === 1) {
              toast.error("Location Access Denied", {
                description:
                  "Please enable location services to update trip progress.",
              });
            }
          },
          { enableHighAccuracy: true }
        );
      } else {
        toast.error("Geolocation Not Supported", {
          description: "Your browser does not support location tracking.",
        });
      }
    };

    // Send immediate update
    sendLocationUpdate();

    // Set up 30 second interval
    const locationInterval = setInterval(sendLocationUpdate, 10000);

    return () => {
      clearInterval(locationInterval);
    };
  }, [updateDriverGenericLocation]);

  return <BaseDashboardLayout Sidebar={DriverSidebar} />;
};

export default DriverLayout;
