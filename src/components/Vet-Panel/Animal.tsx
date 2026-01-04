import React, { useState, useEffect } from "react";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "@/assets/Image Container.png";
import img2 from "@/assets/Image Container (1).png";
import img3 from "@/assets/Image Container (2).png";

// Import Redux hooks and API
import {
  useGetClearanceRequestsQuery,
  useActionClearanceRequestMutation,
  useScheduleAppointmentMutation,
} from "@/redux/features/animal/animalApi";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";
import { updateRequestStatus } from "@/redux/features/animal/animalSlice";
import { UnfitReasonModal } from "./NotFitModal";

interface Animal {
  id: string;
  name: string;
  breed: string;
  age: string;
  image: string;
  status:
    | "Certified"
    | "Pending Review"
    | "Pending Evaluation"
    | "Needs Visit"
    | "Not Fit";
  shelter: string;
  updatedTime: string;
  transportDate: string;
  healthConcerns?: string[];
}

const Animal: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [unfitReasonModal, setUnfitReasonModal] = useState(false);
  // API hooks - passing pagination and filters
  const { data: clearanceRequestsData, refetch } = useGetClearanceRequestsQuery(
    {
      page: currentPage,
      limit: 6, // 6 items per page
      search: searchQuery,
      status: statusFilter,
      dateFilter: dateFilter || undefined,
    }
  );

  const [actionClearanceRequest, { isLoading: isActionLoading }] =
    useActionClearanceRequestMutation();
  const [scheduleAppointment, { isLoading: isScheduleLoading }] =
    useScheduleAppointmentMutation();

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, dateFilter]);

  // Helper function to map API status to UI status
  const mapApiStatusToUIStatus = (status: string): Animal["status"] => {
    switch (status) {
      case "CERTIFIED":
        return "Certified";
      case "PENDING_REVIEW":
        return "Pending Review";
      case "PENDING_EVALUATION":
        return "Pending Evaluation";
      case "NEEDS_VISIT":
        return "Needs Visit";
      case "NOT_FIT":
      case "REJECTED":
        return "Not Fit";
      default:
        return "Pending Review";
    }
  };

  // Helper function to format time ago
  const formatTimeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  // Map API data to your UI format
  const animals: Animal[] =
    clearanceRequestsData?.data?.map((request) => {
      // Choose a fallback image based on animal name or index
      const fallbackImages = [img1, img2, img3];
      const imageIndex = request?.animalInfo?.name?.length % 3 || 0;

      return {
        id: request.id,
        name: request.animalInfo?.name || "Unknown",
        breed: request.animalInfo?.breed || "Unknown",
        age: `${request.animalInfo?.age || 0} Years`,
        image: request.animalInfo?.imageUrl || fallbackImages[imageIndex],
        status: mapApiStatusToUIStatus(request.status),
        shelter: request.shelterInfo?.name || "Unknown Shelter",
        updatedTime: formatTimeAgo(request.updatedAt),
        transportDate: new Date(request.transPortDate).toLocaleDateString(
          "en-US",
          {
            month: "short",
            day: "numeric",
            year: "numeric",
          }
        ),
        healthConcerns:
          request.notFitReasons?.length > 0 ? request.notFitReasons : undefined,
      };
    }) || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Certified":
        return "bg-[#E7F8EE] text-[#1E9E46]";
      case "Pending Review":
        return "bg-[#FEF7E8] text-[#C07F00]";
      case "Pending Evaluation":
        return "bg-[#F3F4F6] text-[#4B5563]";
      case "Needs Visit":
        return "bg-[#FEF7E8] text-[#C07F00]";
      case "Not Fit":
        return "bg-[#FEE2E2] text-[#DC2626]";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleDetailsClick = (animal: Animal) => {
    setSelectedAnimal(animal);
    setShowDetailsDialog(true);
  };

  const handleApproveClick = (animal: Animal) => {
    setSelectedAnimal(animal);
    setShowApproveDialog(true);
  };

  const handleRejectClick = (animal: Animal) => {
    setSelectedAnimal(animal);
    setShowRejectDialog(true);
  };

  const handleScheduleClick = (animal: Animal) => {
    setSelectedAnimal(animal);
    setShowScheduleDialog(true);
  };

  const closeAllDialogs = () => {
    setShowDetailsDialog(false);
    setShowApproveDialog(false);
    setShowRejectDialog(false);
    setShowScheduleDialog(false);
    setSelectedAnimal(null);
    setAppointmentDate("");
  };

  const confirmApprove = () => {
    if (selectedAnimal) {
      actionClearanceRequest({
        id: selectedAnimal.id,
        action: "APPROVE",
      })
        .unwrap()
        .then(() => {
          dispatch(
            updateRequestStatus({
              id: selectedAnimal.id,
              status: "CERTIFIED",
            })
          );
          refetch();
          closeAllDialogs();
        })
        .catch((error) => {
          console.error("Failed to approve:", error);
        });
    }
  };
  const HandleFitForTransport = async (id: string) => {
    try {
      await actionClearanceRequest({
        id: id,
        action: "FIT_FOR_TRANSPORT",
      });
      refetch();
      closeAllDialogs();
    } catch (error) {
      console.error("Failed to approve:", error);
    }
  };

  const confirmReject = () => {
    if (selectedAnimal) {
      actionClearanceRequest({
        id: selectedAnimal.id,
        action: "REJECT",
      })
        .unwrap()
        .then(() => {
          dispatch(
            updateRequestStatus({
              id: selectedAnimal.id,
              status: "REJECTED",
            })
          );
          refetch();
          closeAllDialogs();
        })
        .catch((error) => {
          console.error("Failed to reject:", error);
        });
    }
  };

  const confirmSchedule = () => {
    if (selectedAnimal && appointmentDate) {
      const appointmentDateTime = new Date(appointmentDate);
      appointmentDateTime.setHours(10, 30, 0, 0);

      scheduleAppointment({
        id: selectedAnimal.id,
        appointmentDate: appointmentDateTime.toISOString(),
      })
        .unwrap()
        .then(() => {
          refetch();
          closeAllDialogs();
        })
        .catch((error) => {
          console.error("Failed to schedule appointment:", error);
        });
    }
  };

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < (clearanceRequestsData?.metadata?.totalPage || 1)) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const renderActionButtons = (animal: Animal) => {
    if (animal.status === "Certified") {
      return (
        <button
          onClick={() => handleDetailsClick(animal)}
          className="w-full px-4 py-2 bg-[#EFF6FF] text-[#2563EB] rounded-lg hover:bg-[#DBEAFE] transition-colors text-sm font-medium"
        >
          Details
        </button>
      );
    }

    if (animal.status === "Pending Review") {
      return (
        <div className="flex gap-2">
          <button
            onClick={() => handleApproveClick(animal)}
            disabled={isActionLoading}
            className="flex-1 px-4 py-2 bg-[#16A34A] text-white rounded-lg h over:bg-[#15803D] transition-colors text-sm font-medium disabled:opacity-50"
          >
            Approve
          </button>
          <button
            onClick={() => handleRejectClick(animal)}
            disabled={isActionLoading}
            className="flex-1 px-4 py-2 bg-[#DC2626] text-white rounded-lg hover:bg-[#B91C1C] transition-colors text-sm font-medium disabled:opacity-50"
          >
            Reject
          </button>
          <button
            onClick={() => handleDetailsClick(animal)}
            className="flex-1 px-4 py-2 bg-[#EFF6FF] text-[#2563EB] rounded-lg hover:bg-[#DBEAFE] transition-colors text-sm font-medium"
          >
            Details
          </button>
        </div>
      );
    }

    if (animal.status === "Pending Evaluation") {
      return (
        <button
          onClick={() => handleDetailsClick(animal)}
          className="w-full px-4 py-2 bg-[#EFF6FF] text-[#2563EB] rounded-lg hover:bg-[#DBEAFE] transition-colors text-sm font-medium"
        >
          Details
        </button>
      );
    }

    if (animal.status === "Needs Visit") {
      return (
        <div className="flex gap-2">
          <button
            onClick={() => handleScheduleClick(animal)}
            disabled={isScheduleLoading}
            className="flex-1 px-4 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors text-sm font-medium disabled:opacity-50"
          >
            Schedule Visit
          </button>
          <button
            onClick={() => handleDetailsClick(animal)}
            className="flex-1 px-4 py-2 bg-[#EFF6FF] text-[#2563EB] rounded-lg hover:bg-[#DBEAFE] transition-colors text-sm font-medium"
          >
            Details
          </button>
        </div>
      );
    }

    if (animal.status === "Not Fit") {
      return (
        <button
          onClick={() => handleDetailsClick(animal)}
          className="w-full px-4 py-2 bg-[#EFF6FF] text-[#2563EB] rounded-lg hover:bg-[#DBEAFE] transition-colors text-sm font-medium"
        >
          Details
        </button>
      );
    }

    return null;
  };
  const renderAnimalBtn = (animal: Animal) => {
    if (animal.status === "Pending Evaluation") {
      return (
        <div className="flex gap-1.5">
          <button
            onClick={() => {
              closeAllDialogs();
              setUnfitReasonModal(true);
            }}
            className="w-fit px-4 cursor-pointer py-2 bg-red-600 text-white rounded-lg 
             hover:bg-red-700 transition-colors text-sm font-medium"
          >
            Not Fit
          </button>

          <button
            onClick={() => HandleFitForTransport(animal.id)}
            disabled={isActionLoading}
            className="w-fit cursor-pointer px-4 py-2 bg-emerald-600 text-white rounded-lg
             hover:bg-emerald-700
             disabled:bg-emerald-400 disabled:cursor-not-allowed
             transition-colors text-sm font-medium"
          >
            Fit for transport {isActionLoading ? "..." : ""}
          </button>
        </div>
      );
    }
  };
  // Render pagination component
  const renderPagination = () => {
    const totalPages = clearanceRequestsData?.metadata?.totalPage || 1;
    const current = currentPage;

    if (totalPages <= 1) return null;

    const pages = [];

    // Always show first page
    pages.push(1);

    // Show current page and surrounding pages
    if (current > 3) pages.push("...");

    for (
      let i = Math.max(2, current - 1);
      i <= Math.min(totalPages - 1, current + 1);
      i++
    ) {
      if (!pages.includes(i)) pages.push(i);
    }

    if (current < totalPages - 2) pages.push("...");

    // Always show last page if not already shown
    if (!pages.includes(totalPages) && totalPages > 1) {
      pages.push(totalPages);
    }

    return (
      <div className="flex items-center justify-center mt-8 space-x-2">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className="flex items-center justify-center w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {pages.map((page, index) =>
          page === "..." ? (
            <span key={`ellipsis-${index}`} className="px-3 py-2">
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => handlePageClick(page as number)}
              className={`w-10 h-10 flex items-center justify-center rounded-lg border ${
                currentPage === page
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="flex items-center justify-center w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="ml-4 text-sm text-gray-600">
          Page {currentPage} of {totalPages} •{" "}
          {clearanceRequestsData?.metadata?.total || 0} total items
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Animal Certifications
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Review and manage health certifications for transport
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search Animals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-[300px] pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:w-48"
          >
            <option value="">All Status</option>
            <option value={"CERTIFIED"}>Certified</option>
            <option value="PENDING_REVIEW">Pending Review</option>
            <option value={"PENDING_EVALUATION"}>Pending Evaluation</option>
            <option value={"NEEDS_VISIT"}>Needs Visit</option>
            <option value={"NOT_FIT"}>Not Fit</option>
            <option value={"REJECTED"}>Rejected</option>
          </select>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:w-48"
          >
            <option value="">All Time</option>
            <option value="TODAY">Today</option>
            <option value="THIS_WEEK">This Week</option>
            <option value="LAST_WEEK">Last Week</option>
            <option value="THIS_MONTH">This Month</option>
            <option value="LAST_MONTH">Last Month</option>
            <option value="ALL">All</option>
          </select>
        </div>

        {/* Cards Grid */}
        {animals.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {animals.map((animal) => (
                <div
                  key={animal.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="p-5">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-20 h-20 shrink-0">
                        <img
                          src={animal.image}
                          alt={`Image of ${animal.name}`}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900 truncate">
                            {animal.name}
                          </h3>
                          <span
                            className={`px-2.5 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${getStatusColor(
                              animal.status
                            )}`}
                          >
                            {animal.status}
                          </span>
                        </div>
                        <p className="text-sm text-blue-600 font-medium mb-1">
                          {animal.breed}
                        </p>
                        <p className="text-sm text-gray-600">{animal.age}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Shelter:</span>
                        <span className="text-gray-900 font-medium">
                          {animal.shelter}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Updated:</span>
                        <span className="text-gray-900 font-medium">
                          {animal.updatedTime}
                        </span>
                      </div>
                      <div className="pt-3 border-t border-gray-200">
                        <p className="text-xs text-gray-600 mb-1">Transport</p>
                        <p className="text-sm font-semibold text-gray-900">
                          {animal.transportDate}
                        </p>
                      </div>
                    </div>

                    {animal.healthConcerns && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm font-semibold text-red-700 mb-2">
                          Health Concerns
                        </p>
                        <ul className="space-y-1">
                          {animal.healthConcerns.map((concern, index) => (
                            <li
                              key={index}
                              className="text-xs text-red-600 flex items-start"
                            >
                              <span className="mr-2">•</span>
                              <span>{concern}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {renderActionButtons(animal)}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {renderPagination()}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No animals found matching your filters.
            </p>
          </div>
        )}
      </div>

      {/* All dialogs remain the same */}
      {/* Details Dialog */}
      {showDetailsDialog && selectedAnimal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Animal Details
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Complete certification information
                </p>
              </div>
              <button
                onClick={closeAllDialogs}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Animal Name", value: selectedAnimal.name },
                  { label: "Breed", value: selectedAnimal.breed },
                  { label: "Age", value: selectedAnimal.age },
                  { label: "Status", value: selectedAnimal.status },
                  { label: "Shelter", value: selectedAnimal.shelter },
                  {
                    label: "Transport Date",
                    value: selectedAnimal.transportDate,
                  },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {field.label}
                    </label>
                    <input
                      value={field.value}
                      readOnly
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end">
              {/* <button
                onClick={closeAllDialogs}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button> */}
              {renderAnimalBtn(selectedAnimal)}
            </div>
          </div>
        </div>
      )}

      {/* Approve Dialog */}
      {showApproveDialog && selectedAnimal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Approve Certification
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Confirm approval for transport
                </p>
              </div>
              <button
                onClick={closeAllDialogs}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Animal Name", value: selectedAnimal.name },
                { label: "Breed", value: selectedAnimal.breed },
                { label: "Shelter", value: selectedAnimal.shelter },
                { label: "Status", value: "Approved" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  <input
                    value={field.value}
                    readOnly
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              ))}
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={closeAllDialogs}
                className="flex-1 px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmApprove}
                disabled={isActionLoading}
                className="flex-1 px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {isActionLoading ? "Processing..." : "Confirm Approval"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Dialog */}
      {showRejectDialog && selectedAnimal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Reject Certification
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Confirm rejection with reason
                </p>
              </div>
              <button
                onClick={closeAllDialogs}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Animal Name", value: selectedAnimal.name },
                { label: "Breed", value: selectedAnimal.breed },
                { label: "Shelter", value: selectedAnimal.shelter },
                { label: "Status", value: "Rejected" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  <input
                    value={field.value}
                    readOnly
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              ))}
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={closeAllDialogs}
                className="flex-1 px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmReject}
                disabled={isActionLoading}
                className="flex-1 px-6 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {isActionLoading ? "Processing..." : "Confirm Rejection"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Visit Dialog */}
      {showScheduleDialog && selectedAnimal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Schedule Visit
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Book a health evaluation visit
                </p>
              </div>
              <button
                onClick={closeAllDialogs}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Animal Name", value: selectedAnimal.name },
                { label: "Breed", value: selectedAnimal.breed },
                { label: "Shelter", value: selectedAnimal.shelter },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  <input
                    value={field.value}
                    readOnly
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Visit Date
                </label>
                <input
                  type="date"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={closeAllDialogs}
                className="flex-1 px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmSchedule}
                disabled={isScheduleLoading || !appointmentDate}
                className="flex-1 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isScheduleLoading ? "Scheduling..." : "Schedule Visit"}
              </button>
            </div>
          </div>
        </div>
      )}
      <UnfitReasonModal
        open={unfitReasonModal}
        onOpenChange={setUnfitReasonModal}
      />
    </div>
  );
};

export default Animal;
