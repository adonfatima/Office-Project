import { useEffect } from "react";
import DriverDashboardCard from "./DriverDashboardCard";
import TripsAreaTable from "./TripsAreaTable";
import ActiveManagement from "../trips/ActiveManagement";
import { useNotificationSocket } from "@/context/NotificationSocketContext";

const DriverDashboard = () => {
  const { updateDriverGenericLocation, isConnected } = useNotificationSocket();

  useEffect(() => {
    if (!isConnected || !("geolocation" in navigator)) return;

    const sendLocation = () => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          updateDriverGenericLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            heading: position.coords.heading || undefined,
            speed: position.coords.speed || undefined,
            accuracy: position.coords.accuracy,
          });
          console.log("Driver location updated globally", position.coords);
        },
        (error) => {
          console.error("Error getting driver location:", error);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );
    };

    // Send immediately and then every 30 seconds
    sendLocation();
    const interval = setInterval(sendLocation, 30000);

    return () => clearInterval(interval);
  }, [updateDriverGenericLocation, isConnected]);

  return (
    <div className="space-y-6">
      <div>
        <DriverDashboardCard />
      </div>
      <div>
        <TripsAreaTable />
      </div>
      <div>
        <ActiveManagement />
      </div>
    </div>
  );
};

export default DriverDashboard;
