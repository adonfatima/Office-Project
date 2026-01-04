/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/ShelterDashboard/Dashboard/TripsAreaTable.tsx
import React, { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  useGetTripsByLocationQuery,
  useGetSingleTripQuery,
  useAcceptRejectTripMutation,
} from "@/redux/features/driverTripsAreaTable/driverTripsAreaTableApi";
import {
  setFilters,
  setSelectedTripId,
  setIsViewDetailsOpen,
  setLocation,
} from "@/redux/features/driverTripsAreaTable/driverTripsAreaTableSlice";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";

interface PriorityBadgeProps {
  priority: "LOW" | "MEDIUM" | "HIGH";
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const priorityConfig = {
    HIGH: {
      bgColor: "bg-[#DD3A2D]",
      textColor: "text-white",
      label: "High",
    },
    MEDIUM: {
      bgColor: "bg-[#F39C12]",
      textColor: "text-white",
      label: "Medium",
    },
    LOW: {
      bgColor: "bg-[#EDEDED]",
      textColor: "text-black",
      label: "Low",
    },
  };

  const config = priorityConfig[priority] || priorityConfig.LOW;

  return (
    <span
      className={`px-3 py-1 text-xs font-medium rounded-[4px] pr-[16px] pl-[16px] pb-[6px] pt-[6px] whitespace-nowrap ${config.bgColor} ${config.textColor}`}
    >
      {config.label}
    </span>
  );
};

const TripsAreaTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const { filters, location, selectedTripId, isViewDetailsOpen } =
    useAppSelector((state) => state.driverTripsAreaTable);

  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);

  // Fetch trips based on location and filters
  const {
    data: tripsData,
    isLoading: isLoadingTrips,
    error: tripsError,
    refetch: refetchTrips,
  } = useGetTripsByLocationQuery({
    latitude: location.latitude,
    longitude: location.longitude,
    radiusKm: filters.radiusKm,
    page: filters.page,
    limit: filters.limit,
    ...(filters.priority !== "all" && { priority: filters.priority }),
    ...(filters.dateFilter && { dateFilter: filters.dateFilter }),
    ...(filters.search && { search: filters.search }),
  });

  // Fetch single trip details when selected
  const {
    data: singleTripData,
    isLoading: isLoadingSingleTrip,
    error: singleTripError,
  } = useGetSingleTripQuery(selectedTripId!, {
    skip: !selectedTripId,
  });

  // Accept trip mutation
  const [acceptRejectTrip, { isLoading: isProcessing }] =
    useAcceptRejectTripMutation();

  // Handle filter changes
  const handleDistanceChange = (value: string) => {
    dispatch(
      setFilters({
        radiusKm: parseInt(value),
      })
    );
  };

  const handlePriorityChange = (value: string) => {
    dispatch(
      setFilters({
        priority: value,
      })
    );
  };

  // Handle accepting a trip
  const handleAcceptTrip = async (tripId: string) => {
    try {
      await acceptRejectTrip({ id: tripId, approved: true }).unwrap();
      toast.success("Trip accepted successfully!");
      refetchTrips(); // Refresh the trips list
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to accept trip");
    }
  };

  // Handle cancelling a trip
  const handleRejectTrip = async (tripId: string) => {
    try {
      await acceptRejectTrip({ id: tripId, approved: false }).unwrap();
      toast.success("Trip cancelled successfully!");
      refetchTrips(); // Refresh the trips list
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to cancel trip");
    }
  };

  // Handle viewing trip details
  const handleViewDetails = (tripId: string) => {
    dispatch(setSelectedTripId(tripId));
    dispatch(setIsViewDetailsOpen(true));
  };

  // Handle close details modal
  const handleCloseDetails = () => {
    dispatch(setSelectedTripId(null));
    dispatch(setIsViewDetailsOpen(false));
  };

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          dispatch(
            setLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            })
          );
        },
        (error) => {
          console.error("Error getting location:", error);
          // Use default location (NYC)
          dispatch(
            setLocation({
              latitude: 40.7128,
              longitude: -74.006,
            })
          );
        }
      );
    }
  }, [dispatch]);

  // Show loading state
  if (isLoadingTrips) {
    return (
      <div className="h-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-600" />
          <p className="mt-2 text-gray-600">Loading available trips...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (tripsError) {
    return (
      <div className="h-full bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>Failed to load trips. Please try again.</p>
          <Button onClick={refetchTrips} className="mt-4">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const trips = tripsData?.data || [];
  const totalTrips = tripsData?.metadata?.total || 0;

  return (
    <div className="h-full bg-gray-50">
      <div className="rounded-xl border border-[#DBE0E5] bg-white  p-3 sm:p-4 md:p-6 space-y-6 px-4">
        <div className="">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-5">
            {/* Title Section */}
            <div className="w-full text-start sm:text-left">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                Available Trips in Your Area
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Showing {totalTrips} trips within {filters.radiusKm} miles of
                your location
              </p>
            </div>

            {/* Filter Section */}
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              {/* Distance Filter */}
              <div className="w-full sm:w-[250px] md:w-[220px]">
                <Select
                  value={filters.radiusKm.toString()}
                  onValueChange={handleDistanceChange}
                >
                  <SelectTrigger className="w-full h-10 border border-[#B3B3B3] rounded-xl px-5 py-2.5 bg-[#FCFCFC] text-[#484848] text-sm flex items-center justify-between hover:border-gray-400 transition-all">
                    <SelectValue placeholder="Select Distance" />
                  </SelectTrigger>

                  <SelectContent className="bg-white border border-[#B3B3B3] rounded-md shadow-md">
                    <SelectGroup>
                      <SelectLabel className="px-4 pt-2 text-gray-500 text-sm">
                        Distance (Miles)
                      </SelectLabel>
                      <SelectItem value="5">5 Miles</SelectItem>
                      <SelectItem value="10">10 Miles</SelectItem>
                      <SelectItem value="25">25 Miles</SelectItem>
                      <SelectItem value="50">50 Miles</SelectItem>
                      <SelectItem value="100">100 Miles</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* Priority Filter */}
              <div className="w-full sm:w-[250px] md:w-[220px]">
                <Select
                  value={filters.priority}
                  onValueChange={handlePriorityChange}
                >
                  <SelectTrigger className="w-full h-10 border border-[#B3B3B3] rounded-xl px-5 py-2.5 bg-[#FCFCFC] text-[#484848] text-sm flex items-center justify-between hover:border-gray-400 transition-all">
                    <SelectValue placeholder="Select Priority" />
                  </SelectTrigger>

                  <SelectContent className="bg-white border border-[#B3B3B3] rounded-md shadow-md">
                    <SelectGroup>
                      <SelectLabel className="px-4 pt-2 text-gray-500 text-sm">
                        Priority Level
                      </SelectLabel>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="LOW">Low</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 border border-[#E4E4E4] rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-4 w-full">
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                {trips.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No trips available in your area. Try expanding the search
                    radius.
                  </div>
                ) : (
                  <table className="min-w-[800px] w-full text-sm">
                    <thead className="bg-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                          Trip ID
                        </th>
                        <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                          Animal Name
                        </th>
                        <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                          Pick-Up Location
                        </th>
                        <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                          Drop-off Location
                        </th>
                        <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                          Priority
                        </th>
                        <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                          Transport Date
                        </th>
                        <th className="px-6 py-4 text-center font-medium text-gray-700 whitespace-nowrap">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {trips.map((trip: any) => (
                        <tr key={trip.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-semibold whitespace-nowrap">
                            {trip.id.substring(0, 8)}...
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {trip.animalName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="max-w-[200px] truncate">
                              {trip.pickUpLocation}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="max-w-[200px] truncate">
                              {trip?.dropOffLocation}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <PriorityBadge priority={trip.priority} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {new Date(trip.transportDate).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="inline-flex items-center gap-2">
                              <Button
                                onClick={() => handleAcceptTrip(trip.id)}
                                disabled={
                                  isProcessing || trip.status !== "PENDING"
                                }
                                className="p-1.5 hover:bg-green-700 rounded-md bg-[#189E4A] text-white text-xs"
                              >
                                {isProcessing ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  "Accept"
                                )}
                              </Button>

                              <Button
                                onClick={() => handleRejectTrip(trip.id)}
                                disabled={
                                  isProcessing || trip.status !== "PENDING"
                                }
                                className="p-1.5 hover:bg-red-700 rounded-md bg-red-600 text-white text-xs"
                              >
                                {isProcessing ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  "Cancel"
                                )}
                              </Button>

                              <Button
                                onClick={() => handleViewDetails(trip.id)}
                                className="p-1.5 hover:bg-blue-700 rounded-md bg-[#2E6FF3] text-white text-xs whitespace-nowrap"
                              >
                                View Details
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Pagination */}
              {tripsData?.metadata && tripsData.metadata.totalPage > 1 && (
                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-gray-700">
                    Showing page {tripsData.metadata.page} of{" "}
                    {tripsData.metadata.totalPage}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() =>
                        dispatch(
                          setFilters({ page: Math.max(1, filters.page - 1) })
                        )
                      }
                      disabled={filters.page <= 1}
                      variant="outline"
                      size="sm"
                    >
                      Previous
                    </Button>
                    <Button
                      onClick={() =>
                        dispatch(setFilters({ page: filters.page + 1 }))
                      }
                      disabled={filters.page >= tripsData.metadata.totalPage}
                      variant="outline"
                      size="sm"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* View Details Modal */}
      {isViewDetailsOpen && selectedTripId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
            <button
              onClick={handleCloseDetails}
              className="absolute top-4 right-4 cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {isLoadingSingleTrip ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                <span className="ml-2">Loading trip details...</span>
              </div>
            ) : singleTripError ? (
              <div className="text-center text-red-600 py-8">
                Failed to load trip details
              </div>
            ) : singleTripData ? (
              <div className="space-y-6">
                {/* Trip Header */}
                <div className="border-b pb-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Trip Details
                  </h2>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <div className="bg-blue-50 px-3 py-1 rounded-md">
                      <span className="text-sm font-medium text-blue-700">
                        ID: {singleTripData.data.id.substring(0, 8)}...
                      </span>
                    </div>
                    <PriorityBadge priority={singleTripData.data.priority} />
                    <div className="bg-gray-50 px-3 py-1 rounded-md">
                      <span className="text-sm font-medium text-gray-700">
                        Status: {singleTripData.data.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Animal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3">
                      Animal Information
                    </h3>
                    <div className="space-y-2">
                      <p>
                        <span className="font-medium">Name:</span>{" "}
                        {singleTripData.data.animal.name}
                      </p>
                      <p>
                        <span className="font-medium">Species:</span>{" "}
                        {singleTripData.data.animal.species}
                      </p>
                      <p>
                        <span className="font-medium">Breed:</span>{" "}
                        {singleTripData.data.animal.breed}
                      </p>
                      <p>
                        <span className="font-medium">Gender:</span>{" "}
                        {singleTripData.data.animal.gender}
                      </p>
                    </div>
                  </div>

                  {/* Route Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3">Route</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium text-sm text-gray-600">
                          Pick-up:
                        </p>
                        <p>{singleTripData.data.route.from.location}</p>
                        <p className="text-sm text-gray-500">
                          Lat: {singleTripData.data.route.from.latitude}, Lng:{" "}
                          {singleTripData.data.route.from.longitude}
                        </p>
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-600">
                          Drop-off:
                        </p>
                        <p>{singleTripData.data.route.to.location}</p>
                        <p className="text-sm text-gray-500">
                          Lat: {singleTripData.data.route.to.latitude}, Lng:{" "}
                          {singleTripData.data.route.to.longitude}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Transport Details */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-lg mb-3">
                    Transport Details
                  </h3>
                  <div className="space-y-2">
                    <p>
                      <span className="font-medium">Date & Time:</span>{" "}
                      {new Date(
                        singleTripData.data.transportDate
                      ).toLocaleString()}
                    </p>
                    <p>
                      <span className="font-medium">Vet Clearance:</span>{" "}
                      {singleTripData.data.vetClearanceRequired
                        ? "Required"
                        : "Not Required"}
                      {singleTripData.data.vetClearanceRequired && (
                        <span className="ml-2">
                          ({singleTripData.data.vetClearanceType})
                        </span>
                      )}
                    </p>
                    <div>
                      <span className="font-medium">Notes:</span>
                      <p className="mt-1 text-gray-700">
                        {singleTripData.data.transportNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3">Veterinarian</h3>
                    <div className="space-y-2">
                      <p>
                        <span className="font-medium">Name:</span>{" "}
                        {singleTripData.data.vet?.name}
                      </p>
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        {singleTripData.data.vet.email}
                      </p>
                      {singleTripData.data.vet.phone && (
                        <p>
                          <span className="font-medium">Phone:</span>{" "}
                          {singleTripData.data.vet.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3">Shelter</h3>
                    <div className="space-y-2">
                      <p>
                        <span className="font-medium">Name:</span>{" "}
                        {singleTripData?.data?.shelter?.name}
                      </p>
                      {singleTripData.data.shelter.address && (
                        <p>
                          <span className="font-medium">Address:</span>{" "}
                          {singleTripData.data.shelter.address}
                        </p>
                      )}
                      {singleTripData.data.shelter.phone && (
                        <p>
                          <span className="font-medium">Phone:</span>{" "}
                          {singleTripData.data.shelter.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                {singleTripData.data.timeline.length > 0 && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3">Timeline</h3>
                    <div className="space-y-3">
                      {singleTripData.data.timeline.map(
                        (event: any, index: number) => (
                          <div key={index} className="flex items-start">
                            <div className="w-3 h-3 rounded-full bg-blue-500 mt-1 mr-3"></div>
                            <div>
                              <p className="font-medium">{event.status}</p>
                              <p className="text-sm text-gray-600">
                                {event.note}
                              </p>
                              <p className="text-xs text-gray-500">
                                {new Date(event.changedAt).toLocaleString()}
                              </p>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button onClick={handleCloseDetails} variant="outline">
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      handleRejectTrip(singleTripData.data.id);
                      handleCloseDetails();
                    }}
                    disabled={
                      isProcessing || singleTripData.data.status !== "PENDING"
                    }
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Cancel Trip"
                    )}
                  </Button>
                  <Button
                    onClick={() => {
                      handleAcceptTrip(singleTripData.data.id);
                      handleCloseDetails();
                    }}
                    disabled={
                      isProcessing || singleTripData.data.status !== "PENDING"
                    }
                    className="bg-[#189E4A] hover:bg-green-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Accept This Trip"
                    )}
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteDialog && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-center items-center px-4">
          <div className="bg-white rounded-lg p-5 w-full max-w-md shadow-lg relative">
            <h2 className="text-lg font-semibold text-gray-900">
              Delete Trip?
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Are you sure you want to delete{" "}
              <span className="font-semibold">{selectedDeleteId}</span>? This
              action cannot be undone.
            </p>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setDeleteDialog(false)}
                className="px-4 py-2 border border-gray-300 cursor-pointer rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  console.log("Deleted booking:", selectedDeleteId);
                  setDeleteDialog(false);
                  setSelectedDeleteId(null);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripsAreaTable;
