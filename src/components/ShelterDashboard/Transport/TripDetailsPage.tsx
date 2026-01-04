/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import {
  ChevronLeft,
  CheckCircle,
  MapPin,
  Clock,
  User,
  FileText,
  TrendingUp,
  Phone,
  Mail,
  Home,
  Shield,
  AlertCircle,
} from "lucide-react";
import { useGetTransportByIdQuery } from "@/redux/features/shelter/selActiveTableApi";

interface TripDetailsPageProps {
  transportId: string;
}

const TripDetailsPage: React.FC<TripDetailsPageProps> = ({ transportId }) => {
  const [showMessageModal, setShowMessageModal] = useState(false);

  const {
    data: transportData,
    isLoading,
    isError,
  } = useGetTransportByIdQuery(transportId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading transport details...</p>
        </div>
      </div>
    );
  }

  if (isError || !transportData?.data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600">Failed to load transport details</p>
        </div>
      </div>
    );
  }

  const transport = transportData.data;
  const timelineEvents = transport.timeline || [];

  // Calculate progress based on status
  const getProgressPercentage = () => {
    switch (transport.status) {
      case "PENDING":
        return 25;
      case "ACCEPTED":
        return 50;
      case "IN_PROGRESS":
        return 75;
      case "COMPLETED":
        return 100;
      default:
        return 0;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-800";
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "ACCEPTED":
        return "bg-purple-100 text-purple-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "HIGH":
      case "URGENT":
        return "bg-red-100 text-red-800";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800";
      case "LOW":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.history.back()}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Transport Details
                </h1>
                <p className="text-sm text-gray-500">
                  ID: {transport.id.substring(0, 8)}... •{" "}
                  {transport.animal.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                  transport.status
                )}`}
              >
                {transport.status}
              </span>
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full ${getPriorityColor(
                  transport.priority
                )}`}
              >
                {transport.priority}
              </span>
              {transport.driver && (
                <button
                  onClick={() => setShowMessageModal(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
                >
                  Contact Driver
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Progress Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Transport Progress
                </h2>
                <p className="text-sm text-gray-500">
                  Scheduled for {formatDate(transport.transportDate)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {getProgressPercentage()}% Complete
              </div>
              <p className="text-sm text-gray-500">
                {transport.status === "COMPLETED" ? "Completed" : "In Progress"}
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${getProgressPercentage()}%` }}
              />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Animal Information */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-5 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <h3 className="font-semibold text-gray-900">
                    Animal Information
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">
                      Name
                    </label>
                    <p className="text-sm font-medium text-gray-900">
                      {transport.animal.name}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">
                      Species
                    </label>
                    <p className="text-sm font-medium text-gray-900">
                      {transport.animal.species}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">
                      Breed
                    </label>
                    <p className="text-sm font-medium text-gray-900">
                      {transport.animal.breed}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">
                      Gender
                    </label>
                    <p className="text-sm font-medium text-gray-900">
                      {transport.animal.gender}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">
                      Status
                    </label>
                    <p className="text-sm font-medium text-gray-900">
                      {transport.animal.status}
                    </p>
                  </div>
                  {transport.animal.age && (
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">
                        Age
                      </label>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.animal.age} years
                      </p>
                    </div>
                  )}
                  {transport.animal.weight && (
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">
                        Weight
                      </label>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.animal.weight} lbs
                      </p>
                    </div>
                  )}
                  {transport.animal.color && (
                    <div className="col-span-2">
                      <label className="text-xs text-gray-500 mb-1 block">
                        Color
                      </label>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.animal.color}
                      </p>
                    </div>
                  )}
                  {transport.animal.specialNeeds && (
                    <div className="col-span-2">
                      <label className="text-xs text-gray-500 mb-1 block">
                        Special Needs
                      </label>
                      <p className="text-sm text-gray-700">
                        {transport.animal.specialNeeds}
                      </p>
                    </div>
                  )}
                  {transport.animal.medicalNotes && (
                    <div className="col-span-2">
                      <label className="text-xs text-gray-500 mb-1 block">
                        Medical Notes
                      </label>
                      <p className="text-sm text-gray-700">
                        {transport.animal.medicalNotes}
                      </p>
                    </div>
                  )}
                  {transport.animal.behaviorNotes && (
                    <div className="col-span-2">
                      <label className="text-xs text-gray-500 mb-1 block">
                        Behavior Notes
                      </label>
                      <p className="text-sm text-gray-700">
                        {transport.animal.behaviorNotes}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Transport Notes */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-5 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <h3 className="font-semibold text-gray-900">
                    Transport Notes
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {transport.transportNote}
                </p>
                {transport.vetClearanceRequired && (
                  <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-yellow-600" />
                      <p className="text-sm font-medium text-yellow-800">
                        Veterinary Clearance Required
                      </p>
                    </div>
                    <p className="text-sm text-yellow-700 mt-1">
                      Type: {transport.vetClearanceType}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Timeline */}
            {timelineEvents.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="p-5 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">
                      Transport Timeline
                    </h3>
                  </div>
                </div>
                <div className="p-5">
                  <div className="space-y-4">
                    {(() => {
                      const timeline = timelineEvents || [];
                      const inTransitEntries = timeline.filter(
                        (e) => e.status === "IN_TRANSIT"
                      );
                      const otherEntries = timeline.filter(
                        (e) => e.status !== "IN_TRANSIT"
                      );

                      const filteredInTransit: any[] = [];
                      if (inTransitEntries.length > 0) {
                        filteredInTransit.push(inTransitEntries[0]); // First in-transit
                        if (inTransitEntries.length > 1) {
                          filteredInTransit.push(
                            inTransitEntries[inTransitEntries.length - 1]
                          ); // Last in-transit
                        }
                      }

                      const finalTimeline = [
                        ...otherEntries,
                        ...filteredInTransit,
                      ].sort(
                        (a, b) =>
                          new Date(a.changedAt).getTime() -
                          new Date(b.changedAt).getTime()
                      );

                      return finalTimeline.map((event, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div
                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                              index < finalTimeline.length - 1
                                ? "bg-green-100 text-green-600"
                                : "bg-gray-100 text-gray-400"
                            }`}
                          >
                            {index < finalTimeline.length - 1 ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <Clock className="w-4 h-4" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p
                                className={`text-sm font-medium ${
                                  index < finalTimeline.length - 1
                                    ? "text-gray-900"
                                    : "text-gray-500"
                                }`}
                              >
                                {event.note}
                              </p>
                              <span className="text-xs text-gray-500">
                                {new Date(event.changedAt).toLocaleTimeString(
                                  [],
                                  {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  }
                                )}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Status: {event.status}
                            </p>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Route Information */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-5 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  <h3 className="font-semibold text-gray-900">
                    Route Information
                  </h3>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">
                    Pick-up Location
                  </label>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.route.from.location}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Coordinates: {transport.route.from.latitude.toFixed(4)},{" "}
                        {transport.route.from.longitude.toFixed(4)}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">
                    Drop-off Location
                  </label>
                  <div className="flex items-start gap-2">
                    <Home className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.route.to.location}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Coordinates: {transport.route.to.latitude.toFixed(4)},{" "}
                        {transport.route.to.longitude.toFixed(4)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Driver Information */}
            {transport.driver && (
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="p-5 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">
                      Driver Information
                    </h3>
                  </div>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">
                        Name
                      </label>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.driver.name}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">
                        Phone
                      </label>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.driver.phone}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-500 mb-1 block">
                        Email
                      </label>
                      <p className="text-sm font-medium text-blue-600">
                        {transport.driver.email}
                      </p>
                    </div>
                    {transport.driver.vehicleType && (
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">
                          Vehicle Type
                        </label>
                        <p className="text-sm font-medium text-gray-900">
                          {transport.driver.vehicleType}
                        </p>
                      </div>
                    )}
                    {transport.driver.rating && (
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">
                          Rating
                        </label>
                        <p className="text-sm font-medium text-gray-900">
                          ⭐ {transport.driver.rating}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Shelter Information */}
            {transport.shelter && (
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="p-5 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <Home className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">
                      Shelter Information
                    </h3>
                  </div>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">
                        Name
                      </label>
                      <p className="text-sm font-medium text-gray-900">
                        {transport.shelter.name}
                      </p>
                    </div>
                    {transport.shelter.phone && (
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">
                          Phone
                        </label>
                        <p className="text-sm font-medium text-gray-900">
                          {transport.shelter.phone}
                        </p>
                      </div>
                    )}
                    {transport.shelter.address && (
                      <div className="col-span-2">
                        <label className="text-xs text-gray-500 mb-1 block">
                          Address
                        </label>
                        <p className="text-sm text-gray-700">
                          {transport.shelter.address}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && transport.driver && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Contact {transport.driver.name}
            </h3>
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <a
                  href={`tel:${transport.driver.phone}`}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {transport.driver.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <a
                  href={`mailto:${transport.driver.email}`}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {transport.driver.email}
                </a>
              </div>
            </div>
            <button
              onClick={() => setShowMessageModal(false)}
              className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg transition text-sm font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripDetailsPage;
