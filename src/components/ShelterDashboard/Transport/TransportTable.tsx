/* eslint-disable @typescript-eslint/no-explicit-any */
import type React from "react";
import { useState, useRef, useEffect, useCallback } from "react";
import { Calendar, Eye, X, Search, Trash2, Loader2, Plus } from "lucide-react";
import img from "@/assets/target-03.png";
import SectionTitle from "@/common/SectionTitle";
import { useDispatch, useSelector } from "react-redux";
import { AppRootState, AppDispatch } from "@/redux/store";
import { useGetShelterTransportsQuery } from "@/redux/features/shelter/shelterTransportApi";
import { useDeleteTransportMutation } from "@/redux/features/shelter/selActiveTableApi";
import LiveTripTracking from "./LiveTripTracking";
import {
  TransportPriority,
  TransportStatus,
} from "@/redux/types/shelterTransportTypes";
import {
  setDateFilter,
  setPage,
  setSearchQuery,
} from "@/redux/features/shelter/shelterTransportSlice";
import { Link } from "react-router-dom";

const TransportTable: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Get state from Redux
  const { filters, pagination } = useSelector(
    (state: AppRootState) => state.shelterTransport
  );

  // API hooks
  const {
    data: transportsResponse,
    isLoading,
    error,
    refetch,
  } = useGetShelterTransportsQuery(filters);

  // Local state
  const [selectedFilter, setSelectedFilter] = useState("All Time");
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [openTrackDialog, setOpenTrackDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const tableContainerRef = useRef<HTMLDivElement>(null);

  // Mutations
  const [deleteTransport, { isLoading: isDeleting }] =
    useDeleteTransportMutation();

  // Data from API
  const transportRequests = transportsResponse?.data || [];
  const currentPage = filters.page || 1;
  const itemsPerPage = filters.limit || 8;
  const totalPages = pagination.totalPage || 1;

  // Calculate current page items
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRequests = transportRequests.slice(startIndex, endIndex);

  // Scroll logic
  const checkScrollButtons = useCallback(() => {
    if (tableContainerRef.current) {
      // const { scrollLeft, scrollWidth, clientWidth } = tableContainerRef.current
      // Scroll logic implementation
    }
  }, []);

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [checkScrollButtons, currentRequests]);

  // Handlers
  const handlePrev = () => {
    if (currentPage > 1) {
      dispatch(setPage(currentPage - 1));
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      dispatch(setPage(currentPage + 1));
    }
  };

  const handleFilterSelect = (filter: string) => {
    setSelectedFilter(filter);
    setShowFilterDropdown(false);
    dispatch(setDateFilter(filter));
  };

  const handleSearch = () => {
    dispatch(setSearchQuery(searchInput));
  };

  const handleClearSearch = () => {
    setSearchInput("");
    dispatch(setSearchQuery(""));
  };

  const handleTrack = (id: string) => {
    setSelectedTrackId(id);
    setOpenTrackDialog(true);
  };

  const handleDeleteClick = (id: string) => {
    setSelectedDeleteId(id);
    setDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!selectedDeleteId) return;
    try {
      await deleteTransport(selectedDeleteId).unwrap();
      setDeleteDialog(false);
      setSelectedDeleteId(null);
      refetch();
    } catch (err) {
      console.error("Failed to delete transport:", err);
    }
  };

  // Helper functions
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } catch {
      return dateString;
    }
  };

  const getPriorityColor = (priority: TransportPriority) => {
    switch (priority) {
      case "HIGH":
        return "bg-red-100 text-red-700 border-red-200";
      case "MEDIUM":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "LOW":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status: TransportStatus) => {
    switch (status) {
      case "IN_TRANSIT":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "ASSIGNED":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "COMPLETED":
        return "bg-green-100 text-green-700 border-green-200";
      case "PENDING":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "CANCELLED":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusText = (status: TransportStatus) => {
    switch (status) {
      case "IN_TRANSIT":
        return "In Transit";
      case "ASSIGNED":
        return "Assigned";
      case "COMPLETED":
        return "Completed";
      case "PENDING":
        return "Pending";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status;
    }
  };

  const filterOptions = [
    "All Time",
    "Last 1 Week",
    "Last 2 Weeks",
    "Last 1 Month",
    "Last 3 Months",
  ];

  return (
    <div className="w-full min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 mb-4 md:mb-6">
        <div>
          <SectionTitle
            title="Active Transport Requests"
            description="Current and pending transport operations"
          />
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-initial">
            <div className="relative">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Search transports..."
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              {searchInput && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Date Filter */}
          <div className="relative">
            <button
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-sm transition"
            >
              <Calendar className="text-gray-600 w-4 h-4 shrink-0" />
              <span className="text-gray-700 whitespace-nowrap">
                {selectedFilter}
              </span>
              <svg
                className="w-4 h-4 text-gray-600 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {showFilterDropdown && (
              <div className="absolute top-full mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleFilterSelect(option)}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Create Button */}
          <Link
            to="create-transport-request"
            className="flex items-center gap-2 px-4 py-2.5 
             bg-[#0250A9] text-white 
             rounded-lg shadow-md 
             hover:bg-[#0366d6] hover:shadow-lg 
             focus:outline-none focus:ring-2 focus:ring-[#0250A9] focus:ring-offset-2 
             transition-all duration-200 ease-in-out"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">Create New Request</span>
          </Link>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading transports...</p>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="text-center py-8">
          <div className="text-red-600 mb-2">Failed to load transports</div>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      )}

      {/* Table */}
      {!isLoading && !error && (
        <>
          <div className="p-5 border border-[#E4E4E4] rounded-lg ">
            <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
              <div className="xl:col-span-4 w-full">
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                  <div
                    ref={tableContainerRef}
                    onScroll={checkScrollButtons}
                    className="overflow-x-auto"
                  >
                    <table
                      className="w-full text-sm"
                      style={{ minWidth: "900px" }}
                    >
                      <thead className="bg-gray-100 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                            Request ID
                          </th>
                          <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                            Animal Name
                          </th>
                          <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                            From
                          </th>
                          <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                            To
                          </th>
                          <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                            Priority
                          </th>
                          <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                            Date & Time
                          </th>
                          <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-nowrap">
                            Status
                          </th>
                          <th className="px-6 py-4 text-center font-medium text-gray-700 whitespace-nowrap">
                            Actions
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {currentRequests.length > 0 ? (
                          currentRequests.map((request) => (
                            <tr
                              key={request.id}
                              className="border-b border-gray-100 hover:bg-gray-50 transition"
                            >
                              <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                                {request.id.substring(0, 8)}...
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900">
                                {request.animalName}
                                {request.bondedPairName && (
                                  <span className="text-gray-500 text-xs block">
                                    + {request.bondedPairName}
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                                <p
                                  className="truncate max-w-[150px]"
                                  title={request.from}
                                >
                                  {request.from}
                                </p>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                                <p
                                  className="truncate max-w-[150px]"
                                  title={request.to}
                                >
                                  {request.to}
                                </p>
                              </td>
                              <td className="px-6 py-4">
                                <span
                                  className={`px-3 py-1 rounded text-xs font-medium ${getPriorityColor(
                                    request.priority
                                  )}`}
                                >
                                  {request.priority}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                                {formatDate(request.transportDate)}
                              </td>
                              <td className="px-6 py-4">
                                <span
                                  className={`px-3 py-1 rounded text-xs font-medium ${getStatusColor(
                                    request.status
                                  )}`}
                                >
                                  {getStatusText(request.status)}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-center">
                                <div className="flex justify-center items-center gap-2">
                                  <Link
                                    to={`${request.id}`}
                                    className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                                    title="View Details"
                                  >
                                    <Eye className="w-4 h-4 text-blue-600" />
                                  </Link>

                                  {!["PENDING", "CANCELLED"].includes(
                                    request.status
                                  ) && (
                                    <button
                                      onClick={() => handleTrack(request.id)}
                                      className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                                      title="Live Tracking"
                                    >
                                      <img
                                        src={img}
                                        alt="Track"
                                        className="w-4 h-4"
                                      />
                                    </button>
                                  )}

                                  <button
                                    onClick={() =>
                                      handleDeleteClick(request.id)
                                    }
                                    disabled={isDeleting}
                                    className="p-1.5 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50"
                                    title="Delete"
                                  >
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan={8}
                              className="px-6 py-8 text-center text-gray-500"
                            >
                              No transport requests found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-4">
            <p className="text-sm text-gray-600 text-center sm:text-left order-2 sm:order-1">
              Showing{" "}
              <span className="font-medium">
                {Math.min(endIndex, transportRequests.length)}
              </span>{" "}
              of <span className="font-medium">{transportRequests.length}</span>{" "}
              requests (Page {currentPage} of {totalPages})
            </p>
            <div className="flex items-center gap-2 order-1 sm:order-2">
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${
                  currentPage === 1
                    ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400"
                    : "hover:bg-gray-100 bg-white text-gray-700"
                }`}
              >
                Prev
              </button>
              <div className="min-w-[60px] text-center border px-3 py-1.5 rounded-md text-sm font-medium text-gray-700 bg-gray-50">
                {currentPage} / {totalPages}
              </div>
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${
                  currentPage === totalPages
                    ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400"
                    : "hover:bg-gray-100 bg-white text-gray-700"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {/* Details Side Panel */}

      {/* Live Tracking Modal */}
      <LiveTripTracking
        key={selectedTrackId}
        isOpen={openTrackDialog}
        onClose={() => setOpenTrackDialog(false)}
        transportId={selectedTrackId}
      />

      {/* Delete Confirmation Modal */}
      {deleteDialog && (
        <div className="fixed inset-0 z-[300] bg-black/40 backdrop-blur-sm flex justify-center items-center px-4">
          <div className="bg-white rounded-lg p-5 w-full max-w-md shadow-lg relative">
            <h2 className="text-lg font-semibold text-gray-900">
              Delete Transport?
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Are you sure you want to delete this transport? This action cannot
              be undone.
            </p>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setDeleteDialog(false)}
                disabled={isDeleting}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg disabled:opacity-50 flex items-center gap-2 text-sm font-medium"
              >
                {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransportTable;
