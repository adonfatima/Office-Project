/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { MapPin, Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import TripDetailsDialog from "./TripDetailsDialog";
import LiveTripTracking from "../../ShelterDashboard/Transport/LiveTripTracking";
import { useGetDriverTransportHistoryQuery } from "@/redux/features/trips/driverTripHistoryApi";

interface FilterState {
  search: string | undefined;
  status: string | undefined;
  dateFilter: "ALL" | "TODAY" | "THIS_WEEK" | "THIS_MONTH" | "LAST_MONTH";
}

interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  totalItems: number;
}

const TripHistoryTable: React.FC = () => {
  // Local state for filters
  const [filters, setFilters] = useState<FilterState>({
    search: undefined,
    status: undefined,
    dateFilter: "ALL",
  });

  // Local state for pagination
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    itemsPerPage: 10,
    totalPages: 1,
    totalItems: 0,
  });

  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [openTrackDialog, setOpenTrackDialog] = useState<string | null>(null);
  const [localSearch, setLocalSearch] = useState("");
  const debouncedSearch = useRef<NodeJS.Timeout | null>(null);

  // Fetch trips using RTK Query with local filters
  const { data, isLoading, error, refetch } = useGetDriverTransportHistoryQuery(
    {
      page: pagination.currentPage,
      limit: pagination.itemsPerPage,
      dateFilter: filters.dateFilter || "ALL",
      search: filters.search,
      status: filters.status,
    }
  );

  // Update pagination when data changes
  useEffect(() => {
    if (data?.metadata) {
      setPagination((prev) => ({
        ...prev,
        totalPages: data.metadata.totalPage,
        totalItems: data.metadata.total,
        currentPage: data.metadata.page,
      }));
    }
  }, [data?.metadata]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (debouncedSearch.current) {
        clearTimeout(debouncedSearch.current);
      }
    };
  }, []);

  // Handle search changes with debounce
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearch(value);

    // Clear previous timeout
    if (debouncedSearch.current) {
      clearTimeout(debouncedSearch.current);
    }

    // Set new timeout for debounce
    debouncedSearch.current = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        search: value.trim() || undefined,
      }));
      setPagination((prev) => ({ ...prev, currentPage: 1 }));
    }, 500); // 500ms debounce delay
  };

  // Handle status filter changes
  const handleStatusChange = (value: string) => {
    // When "ALL" is selected, set status to undefined
    const statusValue = value === "ALL" ? undefined : value;
    setFilters((prev) => ({
      ...prev,
      status: statusValue,
    }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  // Handle date filter changes
  const handleTimeChange = (value: string) => {
    setFilters((prev) => ({
      ...prev,
      dateFilter: value as FilterState["dateFilter"],
    }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleViewDetails = (tripId: string) => {
    setSelectedTripId(tripId);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };

  const handleItemsPerPageChange = (value: string) => {
    const newItemsPerPage = parseInt(value);
    setPagination((prev) => ({
      ...prev,
      itemsPerPage: newItemsPerPage,
      currentPage: 1,
    }));
  };

  const generatePageNumbers = () => {
    const pages: (number | string)[] = [];
    const totalPages = pagination.totalPages;
    const currentPage = pagination.currentPage;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const getPriorityColor = (priority: any) => {
    switch (priority) {
      case "HIGH":
        return "bg-[#DD3A2D] text-white";
      case "MEDIUM":
        return "bg-[#F39C12] text-white";
      case "LOW":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-700";
      case "IN_TRANSIT":
        return "bg-yellow-100 text-yellow-700";
      case "CANCELLED":
        return "bg-red-100 text-red-700";
      case "ACCEPTED":
        return "bg-blue-100 text-blue-700";
      case "PENDING":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md mx-auto">
          <p className="text-red-600 font-medium">Error loading trips</p>
          <p className="text-red-500 text-sm mt-1">Please try again</p>
          <button
            onClick={() => refetch()}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full">
      <div className="rounded-xl">
        <div className="w-full mb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            {/* LEFT: TITLE SECTION */}
            <div className="max-w-2xl">
              <h1 className="text-2xl font-bold text-gray-900">
                Trip History List
              </h1>
              <p className="mt-1 text-sm text-[#5D646B]">
                These are the trips you have accepted, completed, and are
                currently in progress. You can track their status and manage
                your tasks as you transport the animal to its destination.
              </p>
            </div>

            {/* RIGHT: FILTERS */}
            <div className="flex flex-wrap gap-4 w-full lg:max-w-[720px]">
              {/* Search Filter */}
              <div className="w-full sm:flex-1 lg:w-[220px] relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by animal name..."
                  value={localSearch}
                  onChange={handleSearchChange}
                  className="w-full h-10 border border-[#B3B3B3] rounded-xl pl-10 pr-4 bg-[#FCFCFC] text-sm text-[#484848] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Status Filter */}
              <div className="w-full sm:flex-1 lg:w-[220px]">
                <Select
                  value={filters.status || "ALL"}
                  onValueChange={handleStatusChange}
                >
                  <SelectTrigger className="w-full h-10 border border-[#B3B3B3] rounded-xl px-5 bg-[#FCFCFC] text-sm text-[#484848]">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Status</SelectLabel>
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="ACCEPTED">Accepted</SelectItem>
                      <SelectItem value="IN_TRANSIT">In Transit</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* Time Filter */}
              <div className="w-full sm:flex-1 lg:w-[220px]">
                <Select
                  value={filters.dateFilter}
                  onValueChange={handleTimeChange}
                >
                  <SelectTrigger className="w-full h-10 border border-[#B3B3B3] rounded-xl px-5 bg-[#FCFCFC] text-sm text-[#484848]">
                    <SelectValue placeholder="Select Time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Time Period</SelectLabel>
                      <SelectItem value="ALL">All Time</SelectItem>
                      <SelectItem value="TODAY">Today</SelectItem>
                      <SelectItem value="THIS_WEEK">This Week</SelectItem>
                      <SelectItem value="THIS_MONTH">This Month</SelectItem>
                      <SelectItem value="LAST_MONTH">Last Month</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="p-2 rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-4 w-full">
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Animal Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Pick-Up Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Drop-off Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Transport Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Priority
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="bg-white divide-y divide-gray-200">
                    {data?.data?.map((trip: any) => (
                      <tr
                        key={trip.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">
                            {trip.animalName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {trip.animalSpecies}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div
                            className="max-w-xs truncate"
                            title={trip.pickUpLocation}
                          >
                            <div className="text-gray-900">
                              {trip.pickUpLocation}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div
                            className="max-w-xs truncate"
                            title={trip.dropOffLocation}
                          >
                            <div className="text-gray-900">
                              {trip.dropOffLocation}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                          {formatDate(trip.transportDate)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                              trip.status
                            )}`}
                          >
                            {trip.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-3 py-1 text-xs font-semibold rounded ${getPriorityColor(
                              trip.priority
                            )}`}
                          >
                            {trip.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleViewDetails(trip.id)}
                              className="px-3 py-1.5 text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md transition-colors font-medium"
                            >
                              View Details
                            </button>
                            {!["PENDING", "CANCELLED"].includes(
                              trip.status
                            ) && (
                              <button
                                onClick={() => setOpenTrackDialog(trip.id)}
                                className="px-3 py-1.5 text-sm bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-md transition-colors font-medium flex items-center gap-1"
                              >
                                <MapPin className="w-4 h-4" />
                                Track
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {selectedTripId && (
          <TripDetailsDialog
            tripId={selectedTripId}
            onClose={() => setSelectedTripId(null)}
          />
        )}

        {/* Live Tracking Modal */}
        <LiveTripTracking
          isOpen={!!openTrackDialog}
          onClose={() => setOpenTrackDialog(null)}
          transportId={openTrackDialog}
          defaultDetails={data?.data?.find(
            (t: any) => t.id === openTrackDialog
          )}
        />

        {/* Pagination */}
        {data?.metadata && data.metadata.total > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center mt-6 px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-6">
              <div className="text-sm text-gray-700">
                Showing{" "}
                <span className="font-semibold">
                  {(pagination.currentPage - 1) * pagination.itemsPerPage + 1}
                </span>{" "}
                to{" "}
                <span className="font-semibold">
                  {Math.min(
                    pagination.currentPage * pagination.itemsPerPage,
                    data.metadata.total
                  )}
                </span>{" "}
                of <span className="font-semibold">{data.metadata.total}</span>{" "}
                entries
              </div>

              {/* Items per page selector */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Show:</span>
                <Select
                  value={pagination.itemsPerPage.toString()}
                  onValueChange={handleItemsPerPageChange}
                >
                  <SelectTrigger className="w-20 h-8 border border-gray-300 rounded-md">
                    <SelectValue placeholder="10" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-sm text-gray-700">per page</span>
              </div>
            </div>

            <div className="flex items-center space-x-1 mt-3 sm:mt-0">
              <button
                disabled={pagination.currentPage === 1}
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>

              {generatePageNumbers().map((page, idx) =>
                page === "..." ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className="px-3 py-2 text-gray-500"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => handlePageChange(Number(page))}
                    className={`px-3 py-2 border text-sm font-medium rounded-md transition-colors ${
                      pagination.currentPage === page
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                disabled={pagination.currentPage === pagination.totalPages}
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {!isLoading && (!data?.data || data.data.length === 0) && (
          <div className="text-center py-12 border border-gray-200 rounded-lg bg-gray-50">
            <div className="mx-auto w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">📦</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              No trips found
            </h3>
            <p className="text-gray-500">
              Try adjusting your filters or check back later
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripHistoryTable;
