/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  MapPin,
  ClipboardList,
  User,
  ShieldCheck,
  Truck,
  Activity,
  Award,
  Building,
  Navigation,
  Phone,
  Mail,
  Calendar,
  AlertCircle,
} from "lucide-react";
import {
  TransportPriority,
  TransportStatus,
} from "@/redux/types/shelterTransportTypes";
import LiveTripTracking from "./LiveTripTracking";
import { useLazyGetTransportByIdQuery } from "@/redux/features/shelter/shelterTransportApi";
import LoadingScreen from "./components/LoadingScreen";

// Helper functions (move these to utils or keep here)
const formatDate = (dateString: string): string => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getPriorityColor = (priority: TransportPriority): string => {
  switch (priority) {
    case "HIGH":
      return "bg-orange-100 text-orange-700 border-orange-300";
    case "MEDIUM":
      return "bg-yellow-100 text-yellow-700 border-yellow-300";
    case "LOW":
      return "bg-green-100 text-green-700 border-green-300";
    default:
      return "bg-gray-100 text-gray-700 border-gray-300";
  }
};

const getStatusColor = (status: TransportStatus): string => {
  switch (status) {
    case "COMPLETED":
      return "bg-green-100 text-green-700 border-green-300";
    case "IN_TRANSIT":
      return "bg-purple-100 text-purple-700 border-purple-300";
    case "ASSIGNED":
      return "bg-blue-100 text-blue-700 border-blue-300";
    case "SCHEDULED":
      return "bg-yellow-100 text-yellow-700 border-yellow-300";
    case "PENDING":
      return "bg-gray-100 text-gray-700 border-gray-300";
    case "CANCELLED":
      return "bg-red-100 text-red-700 border-red-300";
    default:
      return "bg-gray-100 text-gray-700 border-gray-300";
  }
};

const getStatusText = (status: TransportStatus): string => {
  switch (status) {
    case "COMPLETED":
      return "Completed";
    case "IN_TRANSIT":
      return "In Transit";
    case "ASSIGNED":
      return "Assigned";
    case "SCHEDULED":
      return "Scheduled";
    case "PENDING":
      return "Pending";
    case "CANCELLED":
      return "Cancelled";
    default:
      return status;
  }
};

const TransportDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showTrack, setShowTrack] = useState(false);

  const [
    getTransportById,
    { data: transportData, isLoading: detailsLoading, error },
  ] = useLazyGetTransportByIdQuery();

  const details = transportData?.data as any | null;

  useEffect(() => {
    if (id) {
      getTransportById(id);
    }
  }, [id, getTransportById]);

  const getVetClearanceColor = (type: string) => {
    switch (type) {
      case "Health":
        return "bg-green-100 text-green-700 border-green-300";
      case "Vaccination":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "Both":
        return "bg-purple-100 text-purple-700 border-purple-300";
      case "No":
        return "bg-gray-100 text-gray-700 border-gray-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (detailsLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-sm p-8 max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Error Loading Details
          </h2>
          <p className="text-gray-600 mb-6">
            Unable to load transport details. Please try again.
          </p>
          <button
            onClick={handleGoBack}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-sm p-8 max-w-md w-full text-center">
          <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Transport Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The requested transport details could not be found.
          </p>
          <button
            onClick={handleGoBack}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      {/* Header */}
      <header className="">
        <div className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handleGoBack}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                type="button"
                aria-label="Go back"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Transport Request Details
                </h1>
                <p className="text-sm text-gray-500">
                  Request ID: <span className="font-mono">{details.id}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider border ${getStatusColor(
                  details.status
                )}`}
              >
                {getStatusText(details.status)}
              </span>
              <button
                onClick={() => setShowTrack(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md text-sm font-medium"
              >
                <Navigation className="w-4 h-4" />
                Live Map
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status & Priority Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-600">
                    Created: {formatDate(details.createdAt)}
                  </span>
                </div>
                {details.transPortDate && (
                  <>
                    <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-600">
                        Scheduled: {formatDate(details.transPortDate)}
                      </span>
                    </div>
                  </>
                )}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-gray-600">Priority:</span>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-bold border uppercase ${getPriorityColor(
                      details.priority
                    )}`}
                  >
                    {details.priority}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Animal Information Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                <Activity className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">
                  Animal Information
                </h3>
              </div>

              <div className="p-6 grid grid-cols-2 gap-4">
                <DetailField label="Animal Name" value={details.animal?.name} />
                <DetailField label="Species" value={details.animal?.species} />
                <DetailField
                  label="Breed"
                  value={details.animal?.breed || "N/A"}
                />
                <DetailField
                  label="Gender"
                  value={details.animal?.gender || "N/A"}
                />
                <DetailField label="Age" value={details.animal?.age || "N/A"} />
                <DetailField
                  label="Weight"
                  value={
                    details.animal?.weight
                      ? `${details.animal.weight} kg`
                      : "N/A"
                  }
                />

                {details.bondedPair && (
                  <div className="col-span-2 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-600 rounded-lg text-white">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-1">
                          Bonded Partner
                        </p>
                        <p className="text-sm font-bold text-blue-900">
                          {details.bondedPair.name} ({details.bondedPair.breed})
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Route Information Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">
                  Route Information
                </h3>
              </div>

              <div className="p-6 space-y-6">
                {/* Pick-up */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Truck className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="w-0.5 h-full bg-gray-200 my-1"></div>
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">
                      Pick-up Location
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      {details.route?.from?.location || "N/A"}
                    </p>
                    {details.shelter && (
                      <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                        <Building className="w-4 h-4 text-blue-400" />
                        {details.shelter.name}
                      </p>
                    )}
                  </div>
                </div>

                {/* Drop-off */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-red-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">
                      Destination
                    </p>
                    <p className="text-sm font-bold text-gray-900">
                      {details.route?.to?.location || "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Transport Notes Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                <ClipboardList className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">
                  Transport Instructions
                </h3>
              </div>
              <div className="p-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <p className="text-gray-700 leading-relaxed">
                    {details.transportNote ||
                      "No specific instructions provided."}
                  </p>
                </div>
                {details.specialInstructions && (
                  <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm font-bold text-yellow-800 mb-1">
                      Special Instructions:
                    </p>
                    <p className="text-yellow-700">
                      {details.specialInstructions}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Veterinary Information Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-bold text-gray-900">
                    Veterinary Information
                  </h3>
                </div>
                {details.vetClearanceRequired && (
                  <span
                    className={`px-2 py-0.5 text-xs font-bold rounded border ${getVetClearanceColor(
                      details.vetClearanceType
                    )}`}
                  >
                    {details.vetClearanceType}
                  </span>
                )}
              </div>

              <div className="p-6">
                {details.vet ? (
                  <div className="grid grid-cols-2 gap-4">
                    <DetailField label="Vet Name" value={details.vet.name} />
                    <DetailField
                      label="License"
                      value={details.vet.license || "N/A"}
                    />
                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">
                          {details.vet.email}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">
                          {details.vet.phone || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center bg-gray-50 rounded-lg border border-dashed border-gray-200">
                    <ShieldCheck className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm font-bold text-gray-400">
                      {details.vetClearanceRequired
                        ? "Vet Assignment Required"
                        : "No Vet Assigned"}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Driver Information Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                <User className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">
                  Driver Information
                </h3>
              </div>

              <div className="p-6">
                {details.driver ? (
                  <div className="grid grid-cols-2 gap-4">
                    <DetailField
                      label="Driver Name"
                      value={details.driver.name}
                    />
                    <DetailField
                      label="Vehicle"
                      value={details.driver.vehicleType || "N/A"}
                    />
                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">
                          {details.driver.email}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">
                          {details.driver.phone || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center bg-gray-50 rounded-lg border border-dashed border-gray-200">
                    <User className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm font-bold text-gray-400">
                      No Driver Assigned
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Transport Timeline Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">
                  Transport Timeline
                </h3>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {(details.timeline || []).map((entry: any, index: number) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center border-2 border-white shadow-sm font-bold text-xs ${
                            entry.status === "COMPLETED"
                              ? "bg-green-500 text-white"
                              : entry.status === "IN_TRANSIT"
                              ? "bg-purple-500 text-white"
                              : entry.status === "ASSIGNED"
                              ? "bg-blue-500 text-white"
                              : "bg-gray-400 text-white"
                          }`}
                        >
                          {index + 1}
                        </div>
                        {index < (details.timeline?.length || 0) - 1 && (
                          <div className="w-px h-full bg-gray-100 my-1"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="text-sm font-bold text-gray-900">
                            {getStatusText(entry.status)}
                          </p>
                          <span className="text-xs text-gray-500">
                            {formatDate(entry.changedAt)}
                          </span>
                        </div>
                        {entry.note && (
                          <p className="text-sm text-gray-600 mt-1 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                            {entry.note}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Live Trip Tracking Modal */}
      <LiveTripTracking
        key={details.id}
        isOpen={showTrack}
        onClose={() => setShowTrack(false)}
        transportId={details.id}
      />
    </div>
  );
};

// Helper component for detail fields
const DetailField = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <div>
    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
      {label}
    </label>
    <p className="text-sm text-gray-900 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
      {value || "N/A"}
    </p>
  </div>
);

export default TransportDetailsPage;
