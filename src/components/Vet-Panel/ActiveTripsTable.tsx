/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import {
  Download,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { toast } from "react-hot-toast";

// Import RTK Query hooks
import {
  useGetHealthReportsQuery,
  useGetHealthReportByIdQuery,
  useDeleteHealthReportMutation,
} from "@/redux/features/health/healthApi";

import HealthReportFilter from "./HealthReportFilter";
import HealthReportDetailsModal from "./HealthReportDetailsModal";

interface ReportItem {
  id: string;
  reportType: string;
  note: string;
  status: string;
  reportUrl: string;
  createdAt: string;
  updatedAt: string;
  veterinarian: {
    id: string;
    name: string;
    phone: string;
    email: string;
  };
  animal: {
    id: string;
    name: string;
    breed: string;
    species: string;
    gender: string;
    age: number;
    weight: number;
    color: string | null;
    shelter: string | null;
    imageUrl: string | null;
  };
  file: {
    id: string;
    url: string;
  };
}

interface ApiResponse {
  success: boolean;
  message: string;
  data: ReportItem[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

const ActiveTripsTable: React.FC = () => {
  // Local state for UI controls
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");

  // Local state for modals and actions
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [selectedDeleteName, setSelectedDeleteName] = useState<string>("");
  const [loadingReportId, setLoadingReportId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState<boolean>(false);
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);

  const itemsPerPage = 6; // Fixed to 10 items per page

  // Use RTK Query hooks with local state
  const {
    data: apiResponse,
    isLoading,
    error,
    refetch,
  } = useGetHealthReportsQuery({
    page: currentPage,
    limit: itemsPerPage,
    search: searchQuery,
    dateFilter: dateFilter !== "all" ? dateFilter : "",
  });

  // Type assertion for the API response
  const response = apiResponse as ApiResponse | undefined;

  // Hook for fetching single report
  const { data: singleReportData, isLoading: isSingleReportLoading } =
    useGetHealthReportByIdQuery(loadingReportId || "", {
      skip: !loadingReportId,
    });

  // Hook for deleting health report
  const [deleteReport] = useDeleteHealthReportMutation();

  // Handle view details click
  const handleViewDetails = (reportId: string) => {
    setLoadingReportId(reportId);
  };

  // When single report data is loaded, open the modal
  useEffect(() => {
    if (singleReportData && loadingReportId) {
      const singleReport = singleReportData as { data: ReportItem };
      setSelectedReport(singleReport.data);
      setDetailsDialogOpen(true);
      setLoadingReportId(null); // Reset loading state
    }
  }, [singleReportData, loadingReportId]);

  // Handle filter changes
  const handleFilterChange = (newFilters: {
    search?: string;
    status?: string;
    dateFilter?: string;
  }) => {
    if (newFilters.search !== undefined) {
      setSearchQuery(newFilters.search);
    }
    if (newFilters.status !== undefined) {
      setFilterStatus(newFilters.status);
    }
    if (newFilters.dateFilter !== undefined) {
      setDateFilter(newFilters.dateFilter);
    }
    setCurrentPage(1); // Reset to first page on filter change
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Invalid Date";
    }
  };

  // Format time for display
  const formatTime = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      console.error("Error formatting time:", error);
      return "Invalid Time";
    }
  };

  // Get status display text and color
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "PENDING":
        return {
          text: "Pending Certification",
          bgColor: "bg-[#FBEFEE]",
          textColor: "text-[#DD3A2D]",
        };
      case "APPROVED":
        return {
          text: "Approved",
          bgColor: "bg-[#EEF4FD]",
          textColor: "text-[#2B4AE5]",
        };
      case "COMPLETED":
        return {
          text: "Completed",
          bgColor: "bg-[#EDFAF2]",
          textColor: "text-[#189E4A]",
        };
      case "AWAITING_VACCINE_CHECK":
        return {
          text: "Awaiting Vaccine Check",
          bgColor: "bg-[#FFF4E0]",
          textColor: "text-[#FE710C]",
        };
      default:
        return {
          text: status,
          bgColor: "bg-[#FFF4E0]",
          textColor: "text-[#FE710C]",
        };
    }
  };

  // Handle delete button click
  const handleDeleteClick = (reportId: string, animalName: string) => {
    setSelectedDeleteId(reportId);
    setSelectedDeleteName(animalName);
    setDeleteDialog(true);
  };

  // Handle download click
  const handleDownload = (fileUrl: string, fileName: string) => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName || "health-report.pdf";
    link.target = "_blank";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Report download started", {
      duration: 2000,
    });
  };

  // Confirm delete function
  const confirmDelete = async () => {
    if (!selectedDeleteId) return;

    setIsDeleting(true);
    try {
      await deleteReport(selectedDeleteId).unwrap();

      toast.success(
        `Health report for ${selectedDeleteName} deleted successfully`,
        {
          duration: 3000,
        }
      );

      refetch();
      setDeleteDialog(false);
      setSelectedDeleteId(null);
      setSelectedDeleteName("");
    } catch (error: any) {
      console.error("Failed to delete report:", error);

      toast.error(
        `Failed to delete report: ${
          error?.data?.message || "Please try again"
        }`,
        { duration: 4000 }
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // Calculate pagination info from API response
  const reports: ReportItem[] = response?.data || [];
  const metadata = response?.metadata;
  const totalItems = metadata?.total || 0;
  const totalPages = metadata?.totalPage || 1;
  const currentLimit = metadata?.limit || itemsPerPage;

  const startItem = totalItems > 0 ? (currentPage - 1) * currentLimit + 1 : 0;
  const endItem = Math.min(currentPage * currentLimit, totalItems);

  // Handle page change
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const maxVisiblePages = 5;
    const pages = [];

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= maxVisiblePages; i++) pages.push(i);
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
      }
    }

    return pages;
  };

  if (isLoading) {
    return (
      <div className="h-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading health reports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-600">
          <p>Error loading health reports</p>
          <button
            onClick={() => refetch()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-50">
      <div className="rounded-xl border border-[#DBE0E5] bg-white shadow-sm p-3 sm:p-4 md:p-6">
        <header className="mb-6">
          <div className="flex justify-between items-center">
            <HealthReportFilter
              onFilterChange={handleFilterChange}
              initialValues={{
                search: searchQuery,
                dateFilter: dateFilter,
              }}
            />
          </div>
        </header>

        <div className="p-5 border border-[#E4E4E4] rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-4 w-full">
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-[800px] w-full text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                        Report ID
                      </th>
                      <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                        Date & Time
                      </th>
                      <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                        Animal Name
                      </th>
                      <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                        Report Type
                      </th>
                      <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                        Notes
                      </th>
                      <th className="px-6 py-4 whitespace-nowrap text-left font-medium text-gray-700">
                        Certification Status
                      </th>
                      <th className="px-6 py-4 whitespace-nowrap text-center font-medium text-gray-700">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {reports.map((report) => {
                      const statusInfo = getStatusInfo(report.status);
                      const fileName = `${report.animal.name}_${
                        report.reportType
                      }_${
                        new Date(report.createdAt).toISOString().split("T")[0]
                      }.pdf`;

                      return (
                        <tr key={report.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-semibold">
                            {report.id.substring(0, 8)}...
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                              <span className="font-medium">
                                {formatDate(report.createdAt)}
                              </span>
                              <span className="text-sm text-gray-500">
                                {formatTime(report.createdAt)}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {report.animal.name}
                            {report.animal.breed && (
                              <div className="text-sm text-gray-500">
                                ({report.animal.breed})
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {report.reportType}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap max-w-xs truncate">
                            {report.note || "No notes"}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-3 py-1 text-xs font-medium rounded-full ${statusInfo.bgColor} ${statusInfo.textColor}`}
                            >
                              {statusInfo.text}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-center">
                            <div className="inline-flex items-center gap-2">
                              {/* View Details Button */}
                              <button
                                onClick={() => handleViewDetails(report.id)}
                                disabled={
                                  isSingleReportLoading &&
                                  loadingReportId === report.id
                                }
                                className="p-1.5 whitespace-nowrap hover:bg-gray-100 rounded-md text-blue-500 underline cursor-pointer flex items-center gap-1"
                              >
                                {isSingleReportLoading &&
                                loadingReportId === report.id ? (
                                  <>
                                    <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                    <span>Loading...</span>
                                  </>
                                ) : (
                                  <>
                                    <Eye className="w-4 h-4" />
                                    <span>View Details</span>
                                  </>
                                )}
                              </button>

                              {/* Download Button */}
                              <button
                                onClick={() =>
                                  handleDownload(report.file.url, fileName)
                                }
                                className="p-1.5 hover:bg-gray-100 rounded-md cursor-pointer text-green-600 flex items-center gap-1"
                                title="Download Report"
                              >
                                <Download className="w-4 h-4" />
                                <span className="text-xs hidden sm:inline">
                                  Download
                                </span>
                              </button>

                              {/* Delete Button */}
                              <button
                                onClick={() =>
                                  handleDeleteClick(
                                    report.id,
                                    report.animal.name
                                  )
                                }
                                className="p-1.5 hover:bg-gray-100 rounded-md cursor-pointer text-red-600 flex items-center gap-1"
                                title="Delete Report"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span className="text-xs hidden sm:inline">
                                  Delete
                                </span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Empty state */}
                {reports.length === 0 && (
                  <div className="text-center py-12">
                    <svg
                      className="w-16 h-16 mx-auto opacity-50 mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No health reports found
                    </h3>
                    <p className="text-gray-600">
                      {searchQuery ||
                      filterStatus !== "all" ||
                      dateFilter !== "all"
                        ? "Try changing your search or filters"
                        : "No health reports have been created yet"}
                    </p>
                  </div>
                )}
              </div>

              {/* Pagination - Only show if there are items */}
              {reports.length > 0 && totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between mt-6 px-4 py-3 border-t border-gray-200 gap-4">
                  <div className="text-sm text-gray-700">
                    Showing <span className="font-medium">{startItem}</span> to{" "}
                    <span className="font-medium">{endItem}</span> of{" "}
                    <span className="font-medium">{totalItems}</span> results
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* First Page */}
                    <button
                      onClick={() => handlePageChange(1)}
                      disabled={currentPage === 1}
                      className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                      title="First Page"
                    >
                      <ChevronsLeft className="w-4 h-4" />
                    </button>

                    {/* Previous Page */}
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                      title="Previous Page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center space-x-1">
                      {getPageNumbers().map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`px-3 py-1 rounded-md text-sm min-w-[36px] ${
                            currentPage === pageNum
                              ? "bg-blue-600 text-white"
                              : "border border-gray-300 hover:bg-gray-100"
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>

                    {/* Next Page */}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage >= totalPages}
                      className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                      title="Next Page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Last Page */}
                    <button
                      onClick={() => handlePageChange(totalPages)}
                      disabled={currentPage >= totalPages}
                      className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                      title="Last Page"
                    >
                      <ChevronsRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Health Report Details Modal */}
      {detailsDialogOpen && selectedReport && (
        <HealthReportDetailsModal
          report={selectedReport}
          onClose={() => {
            setDetailsDialogOpen(false);
            setSelectedReport(null);
          }}
        />
      )}

      {/* DELETE CONFIRM MODAL */}
      {deleteDialog && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-center items-center px-4">
          <div className="bg-white rounded-lg p-5 w-full max-w-md shadow-lg relative">
            <h2 className="text-lg font-semibold text-gray-900">
              Delete Report?
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Are you sure you want to delete the health report for{" "}
              <span className="font-semibold">{selectedDeleteName}</span>? This
              action cannot be undone.
            </p>

            <div className="bg-red-50 border border-red-200 rounded-md p-3 my-4">
              <div className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
                <p className="text-sm text-red-700">
                  This action will permanently delete the report and cannot be
                  recovered.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => {
                  setDeleteDialog(false);
                  setSelectedDeleteId(null);
                  setSelectedDeleteName("");
                }}
                disabled={isDeleting}
                className="px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 cursor-pointer hover:bg-red-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Report</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveTripsTable;
