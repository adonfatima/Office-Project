import React, { useState, useEffect } from "react";
import { Eye, MapPin, Search, Calendar } from "lucide-react";

import {
  useGetActiveTransportQuery,
  useGetTransportDetailsQuery,
} from "@/redux/features/driverActiveManagement/driverActiveManagementApi";
import {
  setFilters,
  clearSelectedTransport,
} from "@/redux/features/driverActiveManagement/driverActiveManagementSlice";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
import TransportDetails from "./TransportDetails";
import LiveTripTracking from "../../ShelterDashboard/Transport/LiveTripTracking";

const ActiveManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const [openDetails, setOpenDetails] = useState<string | null>(null);
  const [openTrackDialog, setOpenTrackDialog] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [dateFilter, setDateFilter] = useState("ALL");

  // Get state from Redux
  const { filters, pagination } = useAppSelector(
    (state) => state.driverActiveManagement
  );

  // Fetch active transports
  const {
    data: transportsData,
    isLoading,
    isError,
    refetch,
  } = useGetActiveTransportQuery(filters);

  // Fetch transport details when opened
  const { data: transportDetails } = useGetTransportDetailsQuery(
    { id: openDetails! },
    { skip: !openDetails }
  );

  // Update local state when Redux filters change
  useEffect(() => {
    setSearchInput(filters.search || "");
    setDateFilter(filters.dateFilter || "ALL");
  }, [filters]);

  const handleViewDetails = (transportId: string) => {
    setOpenDetails(transportId);
  };

  const handleTrackTransport = (transportId: string) => {
    setOpenTrackDialog(transportId);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleSearchSubmit = () => {
    dispatch(setFilters({ search: searchInput, page: 1 }));
  };

  const handleDateFilterChange = (value: string) => {
    setDateFilter(value);
    const dateFilterValue = value === "ALL" ? "" : value;
    dispatch(setFilters({ dateFilter: dateFilterValue, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    dispatch(setFilters({ page }));
  };

  const generatePageNumbers = () => {
    const pages = [];
    const { currentPage, totalPages } = pagination;

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - 1 && i <= currentPage + 1)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }
    return pages;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toUpperCase()) {
      case "HIGH":
        return "bg-[#DD3A2D] text-white";
      case "MEDIUM":
        return "bg-[#F39C12] text-white";
      case "LOW":
        return "bg-[#EDEDED] text-black";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case "ACCEPTED":
        return "bg-[#EEEFFD] text-[#2B4AE5]";
      case "IN_TRANSIT":
        return "bg-yellow-100 text-[#F9A811 ]";
      case "COMPLETED":
        return "bg-green-100 text-green-700";
      case "PENDING":
        return "bg-orange-100 text-orange-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading active transports...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Failed to Load Transports
          </h3>
          <p className="text-gray-600 mb-4">
            There was an error loading the active transports.
          </p>
          <Button onClick={() => refetch()} variant="outline">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const transports = transportsData?.data || [];
  const totalItems = transportsData?.metadata?.total || 0;

  return (
    <div className="h-full space-y-6">
      <div className="rounded-xl space-y-6">
        {/* Header */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Title */}
            <div className="w-full">
              <h1 className="text-2xl font-bold text-gray-900">Active Trips</h1>
              <p className="text-gray-500 text-sm mt-1">
                Current transport operations
              </p>
            </div>

            {/* Search Bar */}
          </div>

          {/* Filters */}
          <div className="flex  justify-between sm:flex-row gap-4 mt-4">
            {/* Date Filter */}
            <div className="w-full sm:w-[200px]">
              <Select value={dateFilter} onValueChange={handleDateFilterChange}>
                <SelectTrigger className="w-full">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Date Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Filter by Date</SelectLabel>
                    <SelectItem value="ALL">All Dates</SelectItem>
                    <SelectItem value="TODAY">Today</SelectItem>
                    <SelectItem value="THIS_WEEK">This Week</SelectItem>
                    <SelectItem value="LAST_WEEK">Last Week</SelectItem>
                    <SelectItem value="THIS_MONTH">This Month</SelectItem>
                    <SelectItem value="LAST_MONTH">Last Month</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search transports..."
                  value={searchInput}
                  onChange={handleSearch}
                  onKeyPress={(e) => e.key === "Enter" && handleSearchSubmit()}
                  className="pl-10 w-full sm:w-64 border-[#C8CFD9]"
                />
                <Button
                  onClick={handleSearchSubmit}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2"
                  size="sm"
                  variant="ghost"
                >
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Transports Table */}
        <div className="p-5 border border-[#CED4DA] rounded-lg">
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            {transports.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🚚</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Active Transports
                </h3>
                <p className="text-gray-600">
                  You don't have any active transports at the moment.
                </p>
              </div>
            ) : (
              <table className="min-w-full ">
                <thead className="bg-[#F8F9FA]  capitalize">
                  <tr>
                    <th className="px-6 py-6 text-left font-medium text-[#0F1325]">
                      Animal
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-[#0F1325]">
                      Pick-up
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-[#0F1325]">
                      Drop-off
                    </th>
                    <th className="px6 py-3 text-left font-medium text-[#0F1325]">
                      Scheduled Time
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-[#0F1325]">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left font-medium text-[#0F1325]">
                      Priority
                    </th>
                    <th className="px-6 py-3 text-center font-medium text-[#0F1325]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y text-sm divide-gray-100">
                  {transports.map((transport) => (
                    <tr
                      key={transport.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold">
                            {transport.animalName}
                          </p>
                          <p className="text-xs text-gray-500">
                            ID: {transport.id.slice(0, 8)}...
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="max-w-xs truncate">
                          {transport.pickUpLocation}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="max-w-xs truncate">
                          {transport.dropOffLocation}
                        </div>
                      </td>
                      <td className="px-6 py-4  whitespace-nowrap">
                        {new Date(transport.transportDate).toLocaleDateString()}

                        <span className="text-xs ml-2 text-gray-500">
                          {new Date(transport.transportDate).toLocaleTimeString(
                            [],
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                            transport.status
                          )}`}
                        >
                          {transport.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-4 py-1.5 text-sm font-medium rounded-sm ${getPriorityColor(
                            transport.priority
                          )}`}
                        >
                          {transport.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-[#2B4AE5]"
                            onClick={() => handleViewDetails(transport.id)}
                          >
                            <Eye className="w-4 h-4 mr-1 " />
                            Details
                          </Button>
                          {!["PENDING", "REJECTED"].includes(
                            transport.status
                          ) && (
                            <Button
                              size="sm"
                              className="text-[#189E4A]"
                              variant="outline"
                              onClick={() => handleTrackTransport(transport.id)}
                            >
                              <MapPin className="w-4 h-4 mr-1" />
                              Track
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      {totalItems > 0 && (
        <div className="flex justify-between items-center mt-4 px-2 text-sm">
          <p>
            Showing {(pagination.currentPage - 1) * pagination.limit + 1} to{" "}
            {Math.min(pagination.currentPage * pagination.limit, totalItems)} of{" "}
            {totalItems} entries
          </p>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={pagination.currentPage === 1}
              onClick={() => handlePageChange(pagination.currentPage - 1)}
            >
              Previous
            </Button>
            {generatePageNumbers().map((page, idx) =>
              page === "..." ? (
                <span key={idx} className="px-3 py-1">
                  ...
                </span>
              ) : (
                <Button
                  key={idx}
                  variant={
                    pagination.currentPage === page ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => handlePageChange(Number(page))}
                >
                  {page}
                </Button>
              )
            )}
            <Button
              variant="outline"
              size="sm"
              disabled={pagination.currentPage === pagination.totalPages}
              onClick={() => handlePageChange(pagination.currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Transport Details Modal */}
      {openDetails && transportDetails?.data && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
            {/* <button
              onClick={() => {
                setOpenDetails(null);
                dispatch(clearSelectedTransport());
              }}
              className="absolute top-4 right-4 z-10 p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button> */}
            <TransportDetails
              transport={transportDetails.data}
              onClose={() => {
                setOpenDetails(null);
                dispatch(clearSelectedTransport());
              }}
            />
          </div>
        </div>
      )}

      {/* Tracking Modal */}
      <LiveTripTracking
        isOpen={!!openTrackDialog}
        onClose={() => setOpenTrackDialog(null)}
        transportId={openTrackDialog}
        defaultDetails={transports.find((t) => t.id === openTrackDialog)}
      />
    </div>
  );
};

export default ActiveManagement;
