/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { X, Eye, Trash2, Loader2 } from "lucide-react";
import TripDetailsPage from "../../Transport/TripDetailsPage";
import LiveTripTracking from "../../Transport/LiveTripTracking";
import img from "@/assets/target-03.png";

import {
  useDeleteTransportMutation,
  useGetActiveTransportsQuery,
} from "@/redux/features/shelter/selActiveTableApi";
import { Transport } from "@/redux/types/selActiveTableTypes";
import SelDasFilter from "./SelDasFilter";

interface Filters {
  page: number;
  search: string;
  dateFilter: any | string;
}

const ActiveTripsTable: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({
    page: 1,
    search: "",
    dateFilter: "ALL",
  });

  const [openProfile, setOpenProfile] = useState<Transport | null>(null);
  const [openTrackDialog, setOpenTrackDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [selectedTransportId, setSelectedTransportId] = useState<string | null>(
    null
  );

  // Fetch active transports with filters
  const {
    data: transportsData,
    isLoading,
    isError,
    refetch,
  } = useGetActiveTransportsQuery(filters);

  // Delete transport mutation
  const [deleteTransport, { isLoading: isDeleting }] =
    useDeleteTransportMutation();

  // Handle view details
  const handleView = (transport: Transport) => {
    setOpenProfile(transport);
    setSelectedTransportId(transport.id);
  };

  // Handle delete confirmation
  const confirmDelete = async () => {
    if (!selectedDeleteId) return;

    try {
      await deleteTransport(selectedDeleteId).unwrap();
      setDeleteDialog(false);
      setSelectedDeleteId(null);
      refetch(); // Refresh the list
    } catch (error) {
      console.error("Failed to delete transport:", error);
    }
  };

  // Handle search
  const handleSearch = (searchTerm: string) => {
    setFilters((prev) => ({ ...prev, search: searchTerm, page: 1 }));
  };

  // Handle date filter change
  const handleDateFilterChange = (filter: string) => {
    setFilters((prev) => ({ ...prev, dateFilter: filter, page: 1 }));
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-700 border-green-200";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "PENDING":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "ACCEPTED":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "CANCELLED":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "HIGH":
      case "URGENT":
        return "text-red-600";
      case "MEDIUM":
        return "text-yellow-600";
      case "LOW":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  if (isLoading) {
    return (
      <div className="h-full w-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading active trips...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="h-full w-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-2">Failed to load trips</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const transports = transportsData?.data || [];
  const metadata = transportsData?.metadata;

  return (
    <div className="h-full w-full bg-gray-50">
      <div className="rounded-xl border border-[#DBE0E5] bg-white shadow-sm p-3 sm:p-4 md:p-6">
        <header className="mb-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div className="w-1/3">
              <h1 className="text-2xl font-bold text-gray-900">Active Trips</h1>
              <p className="text-gray-500 text-sm mt-1">
                {metadata?.total || 0} transport
                {metadata?.total !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="w-2/3 sm:w-auto">
              <SelDasFilter
                onSearch={handleSearch}
                onDateFilterChange={handleDateFilterChange}
              />
            </div>
          </div>
        </header>

        <div className="p-5 border border-[#E4E4E4] rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-4 w-full">
              {transports.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">No active trips found</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Try adjusting your filters
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                  <table className="min-w-[800px] w-full text-sm">
                    <thead className="bg-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                          Trip ID
                        </th>
                        <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                          Animal
                        </th>
                        <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                          From
                        </th>
                        <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                          To
                        </th>
                        <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                          Date & Time
                        </th>
                        <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                          Priority
                        </th>
                        <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                          Status
                        </th>
                        <th className="px-6 py-4 whitespace-nowrap text-center font-medium text-gray-700">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {transports.map((transport) => (
                        <tr key={transport.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-mono text-sm">
                            {transport.id.substring(0, 8)}...
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900">
                                {transport.animalName}
                              </p>
                              {transport.bondedPairName && (
                                <p className="text-xs text-gray-500">
                                  + {transport.bondedPairName}
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-gray-700 truncate max-w-[150px]">
                              {transport.from}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-gray-700 truncate max-w-[150px]">
                              {transport.to}
                            </p>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {formatDate(transport.transportDate)}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`font-medium ${getPriorityColor(
                                transport.priority
                              )}`}
                            >
                              {transport.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                                transport.status
                              )}`}
                            >
                              {transport.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center items-center gap-2">
                              <button
                                onClick={() => handleView(transport)}
                                className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4 text-blue-600" />
                              </button>

                              {!["PENDING", "CANCELLED"].includes(
                                transport.status
                              ) && (
                                <button
                                  onClick={() => {
                                    setSelectedTransportId(transport.id);
                                    setOpenTrackDialog(true);
                                  }}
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
                                onClick={() => {
                                  setSelectedDeleteId(transport.id);
                                  setDeleteDialog(true);
                                }}
                                disabled={isDeleting}
                                className="p-1.5 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Pagination */}
              {metadata && (metadata?.totalPage ?? 0) > 1 && (
                <div className="flex items-center justify-between mt-6 px-4">
                  <div className="text-sm text-gray-700">
                    Showing page {metadata?.page} of {metadata?.totalPage}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        handlePageChange((metadata?.page ?? 1) - 1)
                      }
                      disabled={metadata?.page === 1}
                      className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() =>
                        handlePageChange((metadata?.page ?? 1) + 1)
                      }
                      disabled={metadata?.page === metadata?.totalPage}
                      className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Live Tracking Modal */}
      <LiveTripTracking
        isOpen={openTrackDialog}
        onClose={() => setOpenTrackDialog(false)}
        transportId={selectedTransportId}
      />

      {/* Delete Confirmation Modal */}
      {deleteDialog && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-center items-center px-4">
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
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg disabled:opacity-50 flex items-center gap-2"
              >
                {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trip Details Modal */}
      {openProfile && selectedTransportId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
            <button
              onClick={() => setOpenProfile(null)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <TripDetailsPage transportId={selectedTransportId} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveTripsTable;
