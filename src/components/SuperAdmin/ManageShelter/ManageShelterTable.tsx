/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Eye, Trash2 } from "lucide-react";
import ShelterDetailsView from "./ShelterDetailsView";
import Pending from "./Pending";
import Suspend from "./Suspend";
import {
  useApproveShelterDocumentMutation,
  useApproveShelterMutation,
  useDeleteShelterMutation,
  useGetShelterDetailsQuery,
  useGetSheltersQuery,
} from "@/redux/features/shelter/shelterApi";
import { Shelter } from "@/redux/types/shelter";

interface ShelterUI {
  id: string;
  name: string;
  email: string;
  location: string;
  animals: string;
  transports: string;
  status: "Active" | "Pending" | "Inactive";
}

const ManageShelterTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "PENDING" | "APPROVED" | "ACTIVE" | "INACTIVE"
  >("ALL");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isPendingOpen, setIsPendingOpen] = useState(false);
  const [isSuspendOpen, setIsSuspendOpen] = useState(false);
  const [selectedShelterId, setSelectedShelterId] = useState<string | null>(
    null
  );
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const itemsPerPage = 6;

  // API hooks
  const {
    data: sheltersResponse,
    isLoading,
    error,
    refetch,
  } = useGetSheltersQuery({
    page: currentPage,
    limit: itemsPerPage,
    status: statusFilter !== "ALL" ? statusFilter : undefined,
  });

  // Get single shelter details when selected
  const { data: shelterDetails } =
    useGetShelterDetailsQuery(selectedShelterId || "", {
      skip: !selectedShelterId,
    });

  const [approveShelter] = useApproveShelterMutation();
  const [approveShelterDocument] = useApproveShelterDocumentMutation();
  const [deleteShelter] = useDeleteShelterMutation();

  // Convert API shelter to UI shelter
  const convertToUIShelter = (shelter: Shelter): ShelterUI => {
    let uiStatus: "Active" | "Pending" | "Inactive" = "Pending";

    switch (shelter.status) {
      case "APPROVED":
      case "ACTIVE":
        uiStatus = "Active";
        break;
      case "REJECTED":
      case "INACTIVE":
        uiStatus = "Inactive";
        break;
      case "PENDING":
        uiStatus = "Pending";
        break;
    }

    // Get primary admin email or default
    const primaryEmail =
      shelter.admins && shelter.admins.length > 0
        ? shelter.admins[0].email
        : "No email provided";

    return {
      id: shelter.id,
      name: shelter.name,
      email: primaryEmail,
      location:
        shelter.address !== "N/A" ? shelter.address : "Location not provided",
      animals: shelter.animalsNumber.toString(),
      transports: shelter.transportsNumber.toString(),
      status: uiStatus,
    };
  };

  // Get shelters from API response
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shelters: ShelterUI[] = sheltersResponse?.data
    ? sheltersResponse.data.map(convertToUIShelter)
    : [];

  const totalPages = Math.ceil(
    (sheltersResponse?.metadata?.total || 0) / itemsPerPage
  );
  const startIndex = (currentPage - 1) * itemsPerPage;

  // Scroll Logic
  const checkScrollButtons = () => {
    if (tableContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        tableContainerRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkScrollButtons();
    }, 100);

    const handleResize = () => {
      checkScrollButtons();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [shelters]);

  const scroll = (direction: "left" | "right") => {
    if (tableContainerRef.current) {
      const scrollAmount = 300;
      tableContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScrollButtons, 350);
    }
  };

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-orange-100 text-orange-700";
      case "Inactive":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const statusOptions = [
    { label: "All Status", value: "ALL" },
    { label: "Active", value: "ACTIVE" },
    { label: "Pending", value: "PENDING" },
    { label: "Inactive", value: "INACTIVE" },
  ];

  const handleViewShelter = (
    shelterId: string,
    status: "Active" | "Pending" | "Inactive"
  ) => {
    setSelectedShelterId(shelterId);
    if (status === "Pending") {
      setIsPendingOpen(true);
    } else {
      setIsViewOpen(true);
    }
  };

  const handleDeleteShelter = (shelterId: string) => {
    setSelectedShelterId(shelterId);
    setIsSuspendOpen(true);
  };

  const handleCloseView = () => {
    setIsViewOpen(false);
    setSelectedShelterId(null);
  };

  const handleClosePending = () => {
    setIsPendingOpen(false);
    setSelectedShelterId(null);
  };

  const handleCloseSuspend = () => {
    setIsSuspendOpen(false);
    setSelectedShelterId(null);
  };

  const handleConfirmSuspend = async () => {
    if (selectedShelterId) {
      try {
        await deleteShelter({ shelterId: selectedShelterId }).unwrap();
        refetch(); // Refresh the shelter list
        setIsSuspendOpen(false);
        setSelectedShelterId(null);
      } catch (error) {
        console.error("Failed to delete shelter:", error);
      }
    }
  };

  // Handle shelter approval
  const handleApproveShelter = async (shelterId: string, approved: boolean) => {
    try {
      await approveShelter({ shelterId, approved }).unwrap();
      refetch(); // Refresh the shelter list
    } catch (error) {
      console.error("Failed to approve/reject shelter:", error);
    }
  };

  // Handle document approval
  const handleApproveDocument = async (
    documentId: string,
    approved: boolean
  ) => {
    try {
      await approveShelterDocument({ documentId, approved }).unwrap();
      refetch(); // Refresh the shelter list
    } catch (error) {
      console.error("Failed to approve/reject document:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Loading shelters...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-8 text-center">
        <div className="text-red-600 mb-2">Failed to load shelters</div>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="p-5 border border-[#E4E4E4] rounded-lg">
        <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
          <div className="xl:col-span-4 w-full">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 w-full mb-5">
              {/* Title */}
              <div className="w-full sm:w-auto">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Shelter Management
                </h3>
                <p className="text-sm text-gray-600">
                  Current transport operations
                </p>
              </div>

              {/* Dropdown */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row justify-end gap-3 mt-4">
                <div className="relative w-full sm:w-auto">
                  <button
                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                    className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-sm transition cursor-pointer"
                  >
                    <span className="text-gray-700 whitespace-nowrap">
                      {statusOptions.find((opt) => opt.value === statusFilter)
                        ?.label || "All Status"}
                    </span>
                    <svg
                      className="w-4 h-4 text-gray-600"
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

                  {showStatusDropdown && (
                    <div className="absolute top-full mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                      {statusOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setStatusFilter(option.value as any);
                            setShowStatusDropdown(false);
                            setCurrentPage(1); // Reset to first page when filter changes
                          }}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition cursor-pointer"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Table Section */}
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <div
                ref={tableContainerRef}
                onScroll={checkScrollButtons}
                className="overflow-x-auto"
                style={{
                  WebkitOverflowScrolling: "touch",
                  scrollbarWidth: "thin",
                  scrollbarColor: "#9CA3AF #F3F4F6",
                }}
              >
                <table className="min-w-[900px] w-full text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-6 text-left font-semibold text-gray-700 text-xs">
                        Shelter Name
                      </th>
                      <th className="px-4 py-6 text-left font-semibold text-gray-700 text-xs">
                        Email Address
                      </th>
                      <th className="px-4 py-6 text-left font-semibold text-gray-700 text-xs">
                        Location
                      </th>
                      <th className="px-4 py-6 text-left font-semibold text-gray-700 text-xs">
                        Animals
                      </th>
                      <th className="px-4 py-6 text-left font-semibold text-gray-700 text-xs">
                        Transports
                      </th>
                      <th className="px-4 py-6 text-left font-semibold text-gray-700 text-xs">
                        Status
                      </th>
                      <th className="px-4 py-6 text-center font-semibold text-gray-700 text-xs">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {shelters.map((shelter, index) => (
                      <tr
                        key={shelter.id}
                        className={`${
                          index !== shelters.length - 1
                            ? "border-b border-gray-100"
                            : ""
                        } hover:bg-gray-50 transition`}
                      >
                        <td className="px-4 py-5 whitespace-nowrap text-gray-900 font-medium">
                          {shelter.name}
                        </td>
                        <td className="px-4 py-5 whitespace-nowrap text-gray-600">
                          {shelter.email}
                        </td>
                        <td className="px-4 py-5 whitespace-nowrap text-gray-600">
                          {shelter.location}
                        </td>
                        <td className="px-4 py-5 whitespace-nowrap text-gray-600">
                          {shelter.animals}
                        </td>
                        <td className="px-4 py-5 whitespace-nowrap text-gray-600">
                          {shelter.transports}
                        </td>
                        <td className="px-4 py-5 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              shelter.status
                            )}`}
                          >
                            {shelter.status}
                          </span>
                        </td>
                        <td className="px-4 py-5 whitespace-nowrap text-center">
                          <div className="flex items-center justify-center gap-3">
                            <button
                              onClick={() =>
                                handleViewShelter(shelter.id, shelter.status)
                              }
                              title="View Details"
                              className="flex items-center cursor-pointer justify-center rounded-md border border-slate-200 
                 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-800 
                 transition-colors duration-200"
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() =>
                                handleDeleteShelter(shelter.id)
                              }
                              title="Delete Shelter"
                              className="flex items-center cursor-pointer justify-center rounded-md border border-red-200 
                 p-2 text-red-600 hover:bg-red-50 hover:text-red-700 
                 transition-colors duration-200"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Scroll Navigation Buttons - Mobile */}
            <div className="flex justify-center items-center gap-2 mt-4 mb-4 lg:hidden">
              <button
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${
                  canScrollLeft
                    ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
                    : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Left</span>
              </button>
              <button
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${
                  canScrollRight
                    ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
                    : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                }`}
              >
                <span>Right</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
              <p className="text-sm text-gray-600 text-center sm:text-left order-2 sm:order-1">
                Showing{" "}
                <span className="font-medium">
                  {startIndex + 1} to{" "}
                  {Math.min(
                    startIndex + itemsPerPage,
                    sheltersResponse?.metadata?.total || 0
                  )}
                </span>{" "}
                of{" "}
                <span className="font-medium">
                  {sheltersResponse?.metadata?.total || 0}
                </span>{" "}
                entries
              </p>
              <div className="flex items-center gap-2 order-1 sm:order-2">
                <button
                  onClick={handlePrev}
                  disabled={currentPage === 1}
                  className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${
                    currentPage === 1
                      ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
                      : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
                  }`}
                >
                  Prev
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-8 h-8 rounded-lg text-sm font-medium transition cursor-pointer ${
                          currentPage === pageNum
                            ? "bg-blue-600 text-white"
                            : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleNext}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${
                    currentPage === totalPages
                      ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
                      : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
                  }`}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shelter Details View Modal (for Active/Inactive shelters) */}
      <ShelterDetailsView
        isOpen={isViewOpen}
        onClose={handleCloseView}
        shelterId={selectedShelterId}
        shelterData={shelterDetails?.data}
        onApproveShelter={handleApproveShelter}
        onApproveDocument={handleApproveDocument}
      />

      {/* Pending Shelter Document Viewer (for Pending shelters) */}
      <Pending
        isOpen={isPendingOpen}
        onClose={handleClosePending}
        shelterId={selectedShelterId}
        shelterData={shelterDetails?.data}
        onApproveShelter={handleApproveShelter}
        onApproveDocument={handleApproveDocument}
      />

      {/* Suspend Shelter Dialog */}
      <Suspend
        isOpen={isSuspendOpen}
        onClose={handleCloseSuspend}
        onConfirm={handleConfirmSuspend}
        shelterName={
          shelters.find((s) => s.id === selectedShelterId)?.name || "Shelter"
        }
      />
    </div>
  );
};

export default ManageShelterTable;

