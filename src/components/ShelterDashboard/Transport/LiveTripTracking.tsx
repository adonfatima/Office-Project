/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useMemo } from "react";
import {
  MapPin,
  Info,
  Navigation,
  Activity,
  Clock,
  X,
  CloudSun,
  Cloud,
} from "lucide-react";
import {
  GoogleMap,
  useLoadScript,
  Polyline,
  MarkerF,
} from "@react-google-maps/api";
import { useNotificationSocket } from "@/context/useNotificationSocket";

const libraries: ("places" | "geometry")[] = ["places", "geometry"];

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

interface LiveTripTrackingProps {
  isOpen: boolean;
  onClose: () => void;
  transportId: string | null;
  defaultDetails?: any;
}

const LiveTripTracking: React.FC<LiveTripTrackingProps> = ({
  isOpen,
  onClose,
  transportId,
  defaultDetails,
}) => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_MAP_KEY || "",
    libraries,
  });

  const {
    transportLiveData,
    joinTransportTracking,
    leaveTransportTracking,
    getLiveTransportData,
  } = useNotificationSocket();

  // Helper function to create a simple polyline for fallback
  const createSimplePolyline = (
    startLat: number,
    startLng: number,
    endLat: number,
    endLng: number
  ): string => {
    const points = [];
    const steps = 10;

    for (let i = 0; i <= steps; i++) {
      const lat = startLat + (endLat - startLat) * (i / steps);
      const lng = startLng + (endLng - startLng) * (i / steps);
      points.push({ lat, lng });
    }

    // Simple polyline encoding
    return encodePolyline(points);
  };

  const encodePolyline = (points: { lat: number; lng: number }[]): string => {
    let encoded = "";

    for (const point of points) {
      const lat = Math.round(point.lat * 1e5);
      const lng = Math.round(point.lng * 1e5);

      encoded += encodeNumber(lat);
      encoded += encodeNumber(lng);
    }

    return encoded;
  };

  const encodeNumber = (num: number): string => {
    let encoded = "";
    let value = num < 0 ? ~(num << 1) : num << 1;

    while (value >= 0x20) {
      encoded += String.fromCharCode((0x20 | (value & 0x1f)) + 63);
      value >>= 5;
    }

    encoded += String.fromCharCode(value + 63);
    return encoded;
  };

  // Merge live data with default details for initial state
  const displayData = useMemo(() => {
    if (transportLiveData) return transportLiveData;
    if (!defaultDetails) return null;

    // Map defaultDetails to match transportLiveData structure loosely
    return {
      animalName: defaultDetails.animalName || defaultDetails.animal?.name,
      status: defaultDetails.status,
      pickUpLocation: defaultDetails.from || defaultDetails.pickUpLocation,
      dropOffLocation: defaultDetails.to || defaultDetails.dropOffLocation,
      driverName:
        defaultDetails.driverName ||
        defaultDetails.driver?.name ||
        "Assigned Driver",
      driverConnected: false,
      progressPercentage: 0,
      transportId: defaultDetails.id,
      pickUpLatitude:
        defaultDetails.pickUpLatitude || defaultDetails.route?.from?.latitude,
      pickUpLongitude:
        defaultDetails.pickUpLongitude || defaultDetails.route?.from?.longitude,
      dropOffLatitude:
        defaultDetails.dropOffLatitude || defaultDetails.route?.to?.latitude,
      dropOffLongitude:
        defaultDetails.dropOffLongitude || defaultDetails.route?.to?.longitude,
      currentLatitude: defaultDetails.driver?.currentLatitude,
      currentLongitude: defaultDetails.driver?.currentLongitude,
      distanceRemaining: defaultDetails.distanceRemaining || 0,
      totalDistance: defaultDetails.totalDistance || 0,
      estimatedDropOffTime: defaultDetails.estimatedDropOffTime || null,
      currentLocation:
        defaultDetails.driver?.currentLatitude &&
          defaultDetails.driver?.currentLongitude
          ? "Pending Update"
          : "Unknown",
      milestones: defaultDetails.milestones || [],
      weatherUpdates: defaultDetails.weatherUpdates || [],
      timeLine: defaultDetails.timeLine || [],
      routePolyline: defaultDetails.routePolyline || "",
    };
  }, [transportLiveData, defaultDetails]);

  useEffect(() => {
    if (isOpen && transportId) {
      joinTransportTracking(transportId);
      getLiveTransportData(transportId);
      return () => {
        leaveTransportTracking(transportId);
      };
    }
  }, [
    isOpen,
    transportId,
    joinTransportTracking,
    leaveTransportTracking,
    getLiveTransportData,
  ]);

  const decodedPath = useMemo(() => {
    if (!isLoaded) return [];

    // Try to get polyline from live data first, then from default details
    let polyline = transportLiveData?.routePolyline;

    if (!polyline && defaultDetails?.routePolyline) {
      polyline = defaultDetails.routePolyline;
    }

    // If still no polyline, create a simple straight line between pickup and dropoff
    if (
      !polyline &&
      displayData?.pickUpLatitude &&
      displayData?.pickUpLongitude &&
      displayData?.dropOffLatitude &&
      displayData?.dropOffLongitude
    ) {
      polyline = createSimplePolyline(
        displayData.pickUpLatitude,
        displayData.pickUpLongitude,
        displayData.dropOffLatitude,
        displayData.dropOffLongitude
      );
    }

    if (!polyline) return [];

    try {
      return google.maps.geometry.encoding.decodePath(polyline);
    } catch (e) {
      console.error("Failed to decode polyline", e);
      return [];
    }
  }, [
    isLoaded,
    transportLiveData?.routePolyline,
    defaultDetails?.routePolyline,
    displayData,
  ]);

  const mapCenter = useMemo(() => {
    if (displayData?.currentLatitude && displayData?.currentLongitude) {
      return {
        lat: displayData.currentLatitude,
        lng: displayData.currentLongitude,
      };
    }
    // Fallback to pickup if current unknown
    if (displayData?.pickUpLatitude && displayData?.pickUpLongitude) {
      return {
        lat: displayData.pickUpLatitude,
        lng: displayData.pickUpLongitude,
      };
    }
    return { lat: 40.7128, lng: -74.006 }; // Default center
  }, [displayData]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[210] bg-black/40 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="relative bg-white w-full max-w-6xl max-h-[95vh] rounded-xl shadow-2xl overflow-y-auto">
        {/* Close Button Pin */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-colors z-[220] group"
          type="button"
        >
          <X className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
        </button>

        {!displayData ? (
          <div className="flex flex-col items-center justify-center p-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-500 font-medium">
              {!isLoaded
                ? "Initializing Map..."
                : "Connecting to Live Tracking..."}
            </p>
          </div>
        ) : (
          <div className="p-4 sm:p-8">
            {/* Header */}
            <div className="mb-6 pr-12">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                    <Activity size={22} />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-xl font-bold text-gray-900 truncate">
                      {displayData?.animalName || "Transport tracking"}
                    </h1>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <span
                        className={`w-2 h-2 rounded-full ${transportLiveData
                            ? "bg-green-500 animate-pulse"
                            : "bg-yellow-500"
                          }`}
                      ></span>
                      {transportLiveData
                        ? "Live Tracking Active"
                        : "Connecting..."}{" "}
                      • ID: {transportId?.substring(0, 8)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Map Area */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden h-[350px] sm:h-[450px] lg:h-[550px] shadow-inner-sm relative">
                  <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    center={mapCenter}
                    zoom={12}
                    options={{
                      styles: mapStyles,
                      disableDefaultUI: false,
                      zoomControl: true,
                    }}
                  >
                    {/* Route Polyline */}
                    {decodedPath.length > 0 && (
                      <Polyline
                        path={decodedPath}
                        options={{
                          strokeColor: "#2563eb",
                          strokeOpacity: 0.8,
                          strokeWeight: 4,
                        }}
                      />
                    )}

                    {/* Pickup Marker */}
                    {displayData?.pickUpLatitude &&
                      displayData?.pickUpLongitude && (
                        <MarkerF
                          position={{
                            lat: displayData.pickUpLatitude,
                            lng: displayData.pickUpLongitude,
                          }}
                          label={{
                            text: "A",
                            color: "white",
                            fontWeight: "bold",
                          }}
                          title="Pickup"
                        />
                      )}

                    {/* Dropoff Marker */}
                    {displayData?.dropOffLatitude &&
                      displayData?.dropOffLongitude && (
                        <MarkerF
                          position={{
                            lat: displayData.dropOffLatitude,
                            lng: displayData.dropOffLongitude,
                          }}
                          label={{
                            text: "B",
                            color: "white",
                            fontWeight: "bold",
                          }}
                          title="Destination"
                        />
                      )}

                    {/* Current Location Marker (Truck) */}
                    {displayData?.currentLatitude &&
                      displayData?.currentLongitude && (
                        <MarkerF
                          position={{
                            lat: displayData.currentLatitude,
                            lng: displayData.currentLongitude,
                          }}
                          icon={{
                            url: "https://maps.google.com/mapfiles/kml/shapes/truck.png",
                            scaledSize: new google.maps.Size(40, 40),
                          }}
                          title="Current Position"
                        />
                      )}
                  </GoogleMap>

                  {/* Status Overlay */}
                  {!displayData?.driverConnected && !transportLiveData && (
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px] flex items-center justify-center p-6 text-center">
                      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm">
                        <Activity className="w-12 h-12 text-blue-500 mx-auto mb-4 animate-pulse" />
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          Establishing Connection
                        </h3>
                        <p className="text-gray-500 text-sm">
                          Connecting to the driver's tracking device...
                        </p>
                      </div>
                    </div>
                  )}
                  {transportLiveData && !transportLiveData.driverConnected && (
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px] flex items-center justify-center p-6 text-center">
                      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm">
                        <Activity className="w-12 h-12 text-blue-500 mx-auto mb-4 animate-pulse" />
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          Awaiting Connection
                        </h3>
                        <p className="text-gray-500 text-sm">
                          The driver is currently offline or connecting to the
                          tracking service.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                      <Navigation size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider leading-none mb-1">
                        Remaining
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        {displayData?.distanceRemaining?.toFixed(1) || "0"} mi
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-orange-50 rounded-xl text-orange-600">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider leading-none mb-1">
                        ETA
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        {displayData?.estimatedDropOffTime
                          ? new Date(
                            displayData.estimatedDropOffTime
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                          : "--:--"}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-green-50 rounded-xl text-green-600">
                      <Activity size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider leading-none mb-1">
                        Progress
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        {displayData?.progressPercentage.toFixed(2) || 0}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Transport Timeline & Weather Update */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Transport Timeline Card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Clock size={20} className="text-blue-600" />
                      Transport Timeline
                    </h3>
                    <div className="space-y-4">
                      {displayData?.timeLine?.length > 0 ? (
                        displayData.timeLine.map((entry: any, idx: number) => (
                          <div key={idx} className="flex gap-3 relative group">
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm shrink-0 transition-transform group-hover:scale-110 ${entry.status === "COMPLETED"
                                    ? "bg-green-500 text-white"
                                    : entry.status === "IN_TRANSIT"
                                      ? "bg-purple-500 text-white"
                                      : entry.status === "PICKED_UP"
                                        ? "bg-orange-500 text-white"
                                        : "bg-blue-500 text-white"
                                  }`}
                              >
                                {idx + 1}
                              </div>
                              {idx < displayData.timeLine.length - 1 && (
                                <div className="w-px h-full bg-gray-100 absolute top-6 left-3 group-hover:bg-blue-100 transition-colors"></div>
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="text-sm font-bold text-gray-900 leading-none mb-1">
                                    {entry.status.replace("_", " ")}
                                  </p>
                                  <p className="text-[10px] font-medium text-gray-500">
                                    {new Date(
                                      entry.createdAt
                                    ).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </p>
                                </div>
                              </div>
                              {entry.note && entry.status !== "IN_TRANSIT" && (
                                <p className="text-xs text-gray-600 mt-2 bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                                  {entry.note}
                                </p>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-6 text-gray-400">
                          <Clock className="w-8 h-8 mx-auto mb-2 opacity-20" />
                          <p className="text-xs font-medium uppercase tracking-widest">
                            Timeline starting...
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Weather Card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Cloud size={20} className="text-blue-600" />
                      Weather Conditions
                    </h3>
                    <div className="space-y-3">
                      {displayData?.weatherUpdates?.map(
                        (w: any, idx: number) => (
                          <div
                            key={idx}
                            className="flex gap-3 bg-blue-50/50 p-3 rounded-xl border border-blue-100/50"
                          >
                            <div className="flex flex-col items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 shrink-0">
                              <CloudSun size={16} />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start">
                                <p className="text-sm font-bold text-gray-900 leading-none mb-1">
                                  {w.location}
                                </p>
                                <p className="text-xs font-bold text-gray-900">
                                  {w.temperature !== null ? `${w.temperature}°F` : '--°F'}
                                </p>
                              </div>
                              <p className="text-xs text-gray-500 capitalize">
                                {w.condition}
                              </p>
                            </div>
                          </div>
                        )
                      )}
                      {(!displayData?.weatherUpdates ||
                        displayData.weatherUpdates.length === 0) && (
                          <p className="text-xs text-gray-400 italic">
                            No weather updates available
                          </p>
                        )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Area */}
              <div className="space-y-6">
                {/* Driver Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b flex items-center justify-between">
                    <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                      Assigned Driver
                    </h3>
                    <div
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${displayData?.driverConnected
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-400"
                        }`}
                    >
                      {displayData?.driverConnected ? "Online" : "Offline"}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold text-xl uppercase">
                        {displayData?.driverName?.charAt(0) || "?"}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {displayData?.driverName || "Unknown Driver"}
                        </p>
                        <p className="text-xs text-gray-500">
                          Professional Driver
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Trip Status Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Info size={20} className="text-blue-600" />
                    Trip Status
                  </h3>

                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                        Current Activity
                      </p>
                      <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 border-l-4 border-l-blue-500">
                        <p className="text-sm font-semibold text-gray-900">
                          {displayData?.status || "Initializing..."}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                          <MapPin size={12} />{" "}
                          {displayData?.currentLocation || "Location pending"}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-50">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                        Milestones
                      </p>
                      <div className="space-y-4">
                        {displayData?.milestones?.map((m: any, idx: number) => (
                          <div key={idx} className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm ${idx === 0
                                    ? "bg-green-500 text-white"
                                    : "bg-gray-200 text-gray-600"
                                  }`}
                              >
                                {idx + 1}
                              </div>
                              {idx < displayData.milestones.length - 1 && (
                                <div className="w-px h-full bg-gray-100 my-1"></div>
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="flex justify-between items-start">
                                <p className="text-sm font-bold text-gray-900 leading-none">
                                  {m.name || "N/A"}
                                </p>
                                <p className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">
                                  {m.eta
                                    ? new Date(m.eta).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                    : (m.distanceFromPickup || 0) + " mi"}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const mapStyles = [
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "landscape",
    stylers: [{ color: "#f8fafc" }],
  },
  {
    featureType: "poi",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#94a3b8" }],
  },
  {
    featureType: "transit",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "water",
    stylers: [{ color: "#e2e8f0" }],
  },
];

export default LiveTripTracking;
