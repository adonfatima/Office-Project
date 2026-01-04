/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
  X,
  MapPin,
  Calendar,
  User,
  Car,
  Shield,
  FileText,
  Clock,
  Navigation,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { TransportDetails } from "@/redux/types/driverActiveManagementTypes";
import { useUpdateTransportStatusMutation } from "@/redux/features/shelter/selActiveTableApi";

interface TransportDetailsProps {
  transport: TransportDetails | null;
  onClose: () => void;
}

const TransportDetails: React.FC<TransportDetailsProps> = ({
  transport,
  onClose,
}) => {
  // ✅ Move hooks to the top (unconditionally)
  const [updateStatus, { isLoading: isUpdating }] =
    useUpdateTransportStatusMutation();

  // Early return for null transport
  if (!transport) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Transport Details
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center py-12">
          <p className="text-gray-500">No transport data available</p>
        </div>
      </div>
    );
  }

  // ✅ Add safe navigation to prevent null errors
  const animal = transport?.animal || {};
  const shelter = transport?.shelter || {};
  const route = transport?.route || { from: {}, to: {} };
  const driver = transport?.driver || {};
  const timeline = transport?.timeline || [];

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getPriorityColor = (priority: string) => {
    if (!priority) return "bg-gray-100 text-gray-800";

    switch (priority.toUpperCase()) {
      case "HIGH":
        return "bg-red-100 text-red-800";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800";
      case "LOW":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleStatusUpdate = async (newStatus: string) => {
    if (!transport?.id) {
      toast.error("Transport ID is missing");
      return;
    }

    try {
      let latitude: number | undefined;
      let longitude: number | undefined;

      // Try to get current position for the timeline
      if ("geolocation" in navigator) {
        try {
          const position = await new Promise<GeolocationPosition>(
            (resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject);
            }
          );
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
        } catch (e) {
          console.warn("Failed to get coordinates for status update", e);
        }
      }

      await updateStatus({
        id: transport.id,
        status: newStatus,
        latitude,
        longitude,
      }).unwrap();

      toast.success(
        `Transport marked as ${newStatus.replace("_", " ").toLowerCase()}`
      );
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update status");
    }
  };

  const getStatusColor = (status: string) => {
    if (!status) return "bg-gray-100 text-gray-800";

    switch (status.toUpperCase()) {
      case "ACCEPTED":
        return "bg-blue-100 text-blue-800";
      case "IN_TRANSIT":
        return "bg-yellow-100 text-yellow-800";
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "PENDING":
        return "bg-gray-100 text-gray-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Transport Details
          </h2>
          <p className="text-gray-500">Trip ID: {transport?.id || "-"}</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Left Column - Animal & Trip Info */}
        <div className="space-y-6">
          {/* Animal Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Animal Information
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold">{animal?.name || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Species</p>
                <p className="font-semibold capitalize">
                  {animal?.species?.toLowerCase() || "-"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Breed</p>
                <p className="font-semibold">{animal?.breed || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-semibold capitalize">
                  {animal?.gender?.toLowerCase() || "-"}
                </p>
              </div>
            </div>
          </div>

          {/* Shelter Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Shelter Information
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold">{shelter?.name || "-"}</p>
              </div>
              {shelter?.phone && (
                <div>
                  <p className="text-sm text-gray-500">Contact</p>
                  <p className="font-semibold">{shelter.phone}</p>
                </div>
              )}
            </div>
          </div>

          {/* Trip Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Navigation className="w-5 h-5" />
              Trip Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Pick-up Location</p>
                  <p className="font-semibold">
                    {route?.from?.location || "-"}
                  </p>
                  <p className="text-xs text-gray-500">
                    Coordinates:{" "}
                    {route?.from?.latitude && route?.from?.longitude
                      ? `${route.from.latitude.toFixed(
                          4
                        )}, ${route.from.longitude.toFixed(4)}`
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Drop-off Location</p>
                  <p className="font-semibold">{route?.to?.location || "-"}</p>
                  <p className="text-xs text-gray-500">
                    Coordinates:{" "}
                    {route?.to?.latitude && route?.to?.longitude
                      ? `${route.to.latitude.toFixed(
                          4
                        )}, ${route.to.longitude.toFixed(4)}`
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm text-gray-500">Scheduled Date & Time</p>
                  <p className="font-semibold">
                    {transport?.transportDate
                      ? formatDate(transport.transportDate)
                      : "-"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-sm text-gray-500">Priority</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                      transport?.priority || "LOW"
                    )}`}
                  >
                    {transport?.priority || "-"}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      transport?.status || "PENDING"
                    )}`}
                  >
                    {transport?.status?.replace("_", " ") || "-"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Transport Notes */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Transport Notes
            </h3>
            <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
              {transport?.transportNote || "No special instructions provided."}
            </p>
          </div>
        </div>

        {/* Right Column - Driver, Shelter & Map */}
        <div className="space-y-6">
          {/* Driver Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Car className="w-5 h-5" />
              Driver Information
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold">
                  {driver?.name || "Not assigned"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <p className="font-semibold">{driver?.phone || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Vehicle</p>
                <p className="font-semibold">{driver?.vehicleType || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Experience</p>
                <p className="font-semibold">
                  {driver?.yearsOfExperience
                    ? `${driver.yearsOfExperience} years`
                    : "-"}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          {timeline.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Timeline
              </h3>
              <div className="space-y-3">
                {timeline.map((item, index) => (
                  <div key={index} className="border-l-2 border-blue-500 pl-4">
                    <p className="font-medium capitalize">
                      {item?.status?.replace("_", " ") || "-"}
                    </p>
                    <p className="text-sm text-gray-500">{item?.note || "-"}</p>
                    <p className="text-xs text-gray-400">
                      {item?.changedAt
                        ? new Date(item.changedAt).toLocaleString()
                        : "-"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {transport.status &&
            transport.status !== "COMPLETED" &&
            transport.status !== "CANCELLED" && (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Trip Actions</h3>
                <div className="space-y-3">
                  {transport.status === "ACCEPTED" && (
                    <Button
                      onClick={() => handleStatusUpdate("PICKED_UP")}
                      disabled={isUpdating}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {isUpdating ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : null}
                      Confirm Pick Up
                    </Button>
                  )}

                  {transport.status === "PICKED_UP" && (
                    <>
                      <Button
                        onClick={() => handleStatusUpdate("IN_TRANSIT")}
                        disabled={isUpdating}
                        className="w-full bg-yellow-600 hover:bg-yellow-700 text-white"
                      >
                        {isUpdating ? (
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : null}
                        Start Trip (In Transit)
                      </Button>
                      <Button
                        onClick={() => handleStatusUpdate("COMPLETED")}
                        disabled={isUpdating}
                        className="w-full bg-green-600 hover:bg-green-700 text-white mt-2"
                      >
                        {isUpdating ? (
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : null}
                        Mark as Completed
                      </Button>
                    </>
                  )}

                  {transport.status === "IN_TRANSIT" && (
                    <Button
                      onClick={() => handleStatusUpdate("COMPLETED")}
                      disabled={isUpdating}
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                    >
                      {isUpdating ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : null}
                      Mark as Completed
                    </Button>
                  )}

                  {["PENDING", "ACCEPTED"].includes(transport.status) && (
                    <Button
                      onClick={() => handleStatusUpdate("CANCELLED")}
                      disabled={isUpdating}
                      variant="default"
                      className="w-full bg-[#DD3A2D] text-white"
                    >
                      {isUpdating ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : null}
                      Cancel Trip
                    </Button>
                  )}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default TransportDetails;
