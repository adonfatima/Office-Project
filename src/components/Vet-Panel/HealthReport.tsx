/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import VetTripFilter from "./vetTripFilter";
import HealthCard from "./HealthCard";
import {
  useGetHealthReportsQuery,
  useDeleteHealthReportMutation,
} from "@/redux/features/health/healthApi";
import { useDebounce } from "use-debounce";

// ...

const HealthReport: React.FC = () => {
  // Local state for filters
  const [searchInput, setSearchInput] = useState("");
  const [dateFilter, setDateFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  // Debounce the search input
  const [debouncedSearch] = useDebounce(searchInput, 500);

  // Local state for dialogs
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [uploadSuccessDialog, setUploadSuccessDialog] = useState(false);

  // Form state for upload
  const [formData, setFormData] = useState<any>({
    status: "PENDING",
    createdAt: new Date().toISOString(),
    animal: {
      name: "",
      species: "",
      breed: "",
      gender: "",
      age: 0,
      weight: 0,
    },
    veterinarian: {
      name: "",
      email: "",
    },
  });

  // RTK Query hooks - always call the API
  const {
    data: healthReportsData,
    isLoading,
    error,
    refetch,
  } = useGetHealthReportsQuery({
    page: currentPage,
    limit: 6,
    search: debouncedSearch,
    dateFilter: dateFilter !== "ALL" ? dateFilter : undefined,
  });
  const [deleteHealthReport] = useDeleteHealthReportMutation();

  // Handle filter changes from VetTripFilter component
  const handleFilterChange = (filters: { search?: string; date?: string }) => {
    if (filters.search !== undefined) {
      setSearchInput(filters.search);
      setCurrentPage(1); // Reset to page 1 when search changes
    }
    if (filters.date !== undefined) {
      setDateFilter(filters.date);
      setCurrentPage(1); // Reset to page 1 when date filter changes
    }
  };

  // Handle view details
  const handleView = (booking: any) => {
    setFormData(booking);
    console.log(formData);
    setOpenUploadDialog(true);
  };

  // Handle form input changes for upload

  const handleOpenDeleteDialog = (reportId: string) => {
    setSelectedReportId(reportId);
    setIsDeleteDialogOpen(true);
  };

  // Handle delete report
  const confirmDelete = async () => {
    if (!selectedReportId) return;

    try {
      await deleteHealthReport(selectedReportId).unwrap();
      setIsDeleteDialogOpen(false);
      setSelectedReportId(null);
      refetch();
    } catch (error) {
      console.error("Failed to delete report:", error);
      alert("Failed to delete report. Please try again.");
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Get status badge styles
  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { bg: string; text: string }> = {
      PENDING: { bg: "bg-[#EEF4FD]", text: "text-[#2B4AE5]" },
      APPROVED: { bg: "bg-[#FFF4E0]", text: "text-[#FE710C]" },
      REJECTED: { bg: "bg-[#FBEFEE]", text: "text-[#DD3A2D]" },
      FLAGGED: { bg: "bg-[#FBEFEE]", text: "text-[#DD3A2D]" },
    };

    const styles = statusMap[status] || {
      bg: "bg-gray-100",
      text: "text-gray-800",
    };
    return `${styles.bg} ${styles.text}`;
  };

  // Get report type display text
  const getReportTypeDisplay = (reportType: string) => {
    const typeMap: Record<string, string> = {
      Vaccination: "Vaccination Record",
      HealthCertificate: "Health Certificate",
      MedicalReport: "Medical Report",
    };
    return typeMap[reportType] || reportType;
  };

  // Loading state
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

  // Error state
  if (error) {
    return (
      <div className="h-full bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">Failed to load health reports</div>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const healthReports = healthReportsData?.data || [];
  const metadata = healthReportsData?.metadata || {
    page: 1,
    limit: 6,
    total: 0,
    totalPage: 1,
  };

  return (
    <div className="h-full">
      <div className="mb-8">
        <HealthCard />
      </div>

      <header className="mb-6">
        <div className="flex justify-between items-center">
          <VetTripFilter
            onFilterChange={handleFilterChange}
            searchValue={searchInput}
            onSearchChange={setSearchInput}
            dateValue={dateFilter}
            onDateChange={setDateFilter}
          />
        </div>
      </header>

      <div className="rounded-xl">
        <div className="p-5 border border-[#E4E4E4] rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-4 w-full">
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-[800px] w-full text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Animal Name
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Uploaded Date
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Report Type
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Shelter Name
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700">
                        Status
                      </th>
                      <th className="px-6 py-4 text-center font-medium text-gray-700">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {healthReports.map((report: any, index: number) => (
                      <tr key={report.id + index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="font-medium">
                            {report.animal.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {report.animal.breed}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {formatDate(report.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          {getReportTypeDisplay(report.reportType)}
                        </td>
                        <td className="px-6 py-4">
                          {report.animal.shelter || "Not assigned"}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusBadge(
                              report.status
                            )}`}
                          >
                            {report.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => handleView(report)}
                              className="p-1.5 hover:bg-gray-100 rounded-md text-blue-500 underline cursor-pointer"
                            >
                              View Details
                            </button>
                            <button
                              onClick={() => handleOpenDeleteDialog(report.id)}
                              className="p-1.5 hover:bg-gray-100 rounded-md cursor-pointer"
                            >
                              {/* You can add trash icon here if needed */}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {healthReports.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          No health reports found.{" "}
                          {searchInput && "Try a different search."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {metadata && metadata.totalPage > 1 && (
                <div className="flex items-center justify-between mt-4 px-4">
                  <div className="text-sm text-gray-700">
                    Showing {(metadata.page - 1) * metadata.limit + 1} to{" "}
                    {Math.min(metadata.page * metadata.limit, metadata.total)}{" "}
                    of {metadata.total} results
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage(metadata.page - 1)}
                      disabled={metadata.page === 1}
                      className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 cursor-pointer"
                    >
                      Previous
                    </button>
                    <span className="px-3 py-1">
                      Page {metadata.page} of {metadata.totalPage}
                    </span>
                    <button
                      onClick={() => setCurrentPage(metadata.page + 1)}
                      disabled={metadata.page === metadata.totalPage}
                      className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 cursor-pointer"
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

      {/* Upload Health Report Dialog */}
      {openUploadDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="  p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Medical Report</h2>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        formData?.status === "PENDING"
                          ? "bg-amber-500"
                          : "bg-green-500"
                      }`}
                    >
                      {formData?.status || "PENDING"}
                    </span>
                    <span className="text-sm">
                      {new Date(formData?.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setOpenUploadDialog(false)}
                  className="text-blue-500 hover:text-blue-200 text-2xl"
                >
                  &times;
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              {/* Animal Information */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">
                  Animal Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-500">Name</label>
                    <p className="font-medium">
                      {formData?.animal?.name || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Species</label>
                    <p className="font-medium">
                      {formData?.animal?.species || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Breed</label>
                    <p className="font-medium">
                      {formData?.animal?.breed || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Gender</label>
                    <p className="font-medium">
                      {formData?.animal?.gender || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Age</label>
                    <p className="font-medium">
                      {formData?.animal?.age || "0"} years
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Weight</label>
                    <p className="font-medium">
                      {formData?.animal?.weight || "0"} kg
                    </p>
                  </div>
                </div>
              </div>

              {/* Veterinarian Information */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">
                  Veterinarian Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-500">Name</label>
                    <p className="font-medium">
                      {formData?.veterinarian?.name || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Email</label>
                    <p className="font-medium">
                      {formData?.veterinarian?.email || "N/A"}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm text-gray-500">Phone</label>
                    <p className="font-medium">
                      {formData?.veterinarian?.phone || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Report Details */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">
                  Report Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-500">Report Type</label>
                    <p className="font-medium">
                      {formData?.reportType || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Notes</label>
                    <div className="mt-1 p-3 bg-gray-50 rounded-lg border">
                      <p className="text-gray-700">
                        {formData?.note || "No notes provided"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical Image */}
              {formData?.reportUrl && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">
                    Medical Image
                  </h3>

                  <a
                    href={formData.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12H9m12 0A9 9 0 113 12a9 9 0 0118 0z"
                      />
                    </svg>
                    View Medical Image
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Upload Success Dialog */}
      {uploadSuccessDialog && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-center items-center px-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg relative">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                <svg
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Upload Successful!
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Your health report has been uploaded successfully.
              </p>
              <button
                onClick={() => setUploadSuccessDialog(false)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 cursor-pointer"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {isDeleteDialogOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-center items-center px-4">
          <div className="bg-white rounded-lg p-5 w-full max-w-md shadow-lg relative">
            <h2 className="text-lg font-semibold text-gray-900">
              Delete Health Report?
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Are you sure you want to delete this health report? This action
              cannot be undone.
            </p>
            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setIsDeleteDialogOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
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

export default HealthReport;
