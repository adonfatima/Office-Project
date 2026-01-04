/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from "react";
import { Eye, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useGetVetsQuery } from "@/redux/features/vet/vetApi";
import { setSelectedVet, setFilters } from "@/redux/features/vet/vetSlice";
import VetDetailsView from "./VetDetailsView";
import Pending from "./Pending";
import Suspend from "./Suspend";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";

const ManageVetTable = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state: any) => state.vets.filters);
  const { data: vetsResponse, isLoading, isError } = useGetVetsQuery(filters || {});
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isPendingOpen, setIsPendingOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [searchValue, setSearchValue] = useState(filters?.search || "");

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const vets = vetsResponse?.data || [];
  const metadata = vetsResponse?.metadata || { page: 1, limit: 10, total: 0, totalPage: 1 };

  const totalPages = metadata.totalPage || 1;
  const totalItems = metadata.total || 0;
  const currentLimit = filters?.limit || metadata.limit || 10;

  // Scroll Logic
  const checkScrollButtons = () => {
    if (tableContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tableContainerRef.current;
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
  }, [vets]);

  useEffect(() => {
    // Initialize filters if they don't exist
    if (!filters) {
      dispatch(setFilters({ page: 1, limit: 10, status: "" }));
    }
  }, [filters, dispatch]);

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

  const handlePrev = () => {
    const newPage = Math.max(currentPage - 1, 1);
    setCurrentPage(newPage);
    dispatch(setFilters({
      ...filters,
      page: newPage
    }));
  };

  const handleNext = () => {
    const newPage = Math.min(currentPage + 1, totalPages);
    setCurrentPage(newPage);
    dispatch(setFilters({
      ...filters,
      page: newPage
    }));
  };

  const handleStatusFilter = (status: string) => {
    const newStatus = status === "All Status" ? "" : status;
    setStatusFilter(status);
    dispatch(setFilters({
      ...filters,
      status: newStatus,
      page: 1
    }));
    setCurrentPage(1);
    setShowStatusDropdown(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setFilters({
      ...filters,
      search: searchValue,
      page: 1
    }));
    setCurrentPage(1);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchValue !== (filters?.search || "")) {
        dispatch(setFilters({
          ...filters,
          search: searchValue,
          page: 1
        }));
        setCurrentPage(1);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue, dispatch, filters]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "APPROVED":
        return "bg-green-100 text-green-700";
      case "PENDING":
        return "bg-orange-100 text-orange-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case "APPROVED":
        return "Active";
      case "PENDING":
        return "Pending";
      case "REJECTED":
        return "Rejected";
      default:
        return status;
    }
  };

  const statusOptions = ["All Status", "APPROVED", "PENDING", "REJECTED"];

  const handleViewVet = (vet: any) => {
    dispatch(setSelectedVet(vet));
    setIsViewOpen(true);
  };

  const handleReviewDocs = (vet: any) => {
    dispatch(setSelectedVet(vet));
    setIsPendingOpen(true);
  };

  const handleDeleteVet = (vet: any) => {
    dispatch(setSelectedVet(vet));
    setIsDeleteOpen(true);
  };

  const handleCloseView = () => {
    setIsViewOpen(false);
    dispatch(setSelectedVet(null));
  };

  const handleClosePending = () => {
    setIsPendingOpen(false);
    dispatch(setSelectedVet(null));
  };

  const handleCloseDelete = () => {
    setIsDeleteOpen(false);
    dispatch(setSelectedVet(null));
  };

  // Calculate showing range
  const calculateShowingRange = () => {
    if (totalItems === 0) {
      return { from: 0, to: 0 };
    }

    const from = ((currentPage - 1) * currentLimit) + 1;
    const to = Math.min(currentPage * currentLimit, totalItems);

    return { from, to };
  };

  const { from, to } = calculateShowingRange();

  if (isLoading) {
    return (
      <div className="w-full p-5 border border-[#E4E4E4] rounded-lg">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full p-5 border border-[#E4E4E4] rounded-lg">
        <div className="flex justify-center items-center h-64">
          <p className="text-red-600">Failed to load vets. Please try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="p-5 border border-[#E4E4E4] rounded-lg">
        <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
          <div className="xl:col-span-4 w-full">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 w-full mb-4">
              {/* Title */}
              <div className="w-full sm:w-auto">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Veterinarian Management
                </h3>
                <p className="text-sm text-gray-600">
                  Manage and monitor veterinarian profiles
                </p>
              </div>

              {/* Dropdown */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row justify-end gap-3 flex-1 lg:max-w-2xl">
                {/* Search Bar */}
                <form onSubmit={handleSearch} className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Search by name, email, phone or license..."
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </form>

                <div className="relative w-full sm:w-auto">
                  <button
                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                    className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-sm transition cursor-pointer"
                  >
                    <span className="text-gray-700 whitespace-nowrap">
                      {statusFilter === 'All Status' ? 'All Status' : getStatusDisplay(statusFilter)}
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
                          key={option}
                          onClick={() => handleStatusFilter(option)}
                          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition cursor-pointer"
                        >
                          {option === 'All Status' ? 'All Status' : getStatusDisplay(option)}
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
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Vet Name
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Email Address
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Phone Number
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        License Number
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Working Hours
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Status
                      </th>
                      <th className="px-4 py-3 text-center font-semibold text-gray-700 text-xs">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {vets.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                          No veterinarians found
                        </td>
                      </tr>
                    ) : (
                      vets.map((vet: any, index: number) => (
                        <tr
                          key={vet.id}
                          className={`${index !== vets.length - 1
                            ? "border-b border-gray-100"
                            : ""
                            } hover:bg-gray-50 transition`}
                        >
                          <td className="px-4 py-3 text-gray-900 font-medium">
                            {vet.name}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {vet.email}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {vet.phone || "N/A"}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {vet.license || "N/A"}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {vet.startTime} - {vet.endTime}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                vet.status
                              )}`}
                            >
                              {getStatusDisplay(vet.status)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-2">
                              {vet.status === "PENDING" && vet.documents && vet.documents.length > 0 && (
                                <button
                                  onClick={() => handleReviewDocs(vet)}
                                  className="text-orange-600 hover:text-orange-700 transition cursor-pointer"
                                  title="Review Documents"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                </button>
                              )}
                              <button
                                onClick={() => handleViewVet(vet)}
                                className="text-blue-600 hover:text-blue-700 transition cursor-pointer"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteVet(vet)}
                                className="text-red-600 hover:text-red-700 transition cursor-pointer"
                                title="Delete Profile"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Scroll Navigation Buttons - Mobile */}
            <div className="flex justify-center items-center gap-2 mt-4 mb-4 lg:hidden">
              <button
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollLeft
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
                className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollRight
                  ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
                  : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                  }`}
              >
                <span>Right</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pagination */}
            {vets.length > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
                <p className="text-sm text-gray-600 text-center sm:text-left order-2 sm:order-1">
                  Showing{" "}
                  <span className="font-medium">
                    {from} to {to}
                  </span>{" "}
                  of <span className="font-medium">{totalItems}</span> entries
                </p>
                <div className="flex items-center gap-2 order-1 sm:order-2">
                  <button
                    onClick={handlePrev}
                    disabled={currentPage === 1}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === 1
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
                          onClick={() => {
                            setCurrentPage(pageNum);
                            dispatch(setFilters({
                              ...filters,
                              page: pageNum
                            }));
                          }}
                          className={`w-8 h-8 rounded-lg text-sm font-medium transition cursor-pointer ${currentPage === pageNum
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
                    className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === totalPages
                      ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
                      : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
                      }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Vet Details View Modal */}
      <VetDetailsView
        isOpen={isViewOpen}
        onClose={handleCloseView}
      />

      {/* Pending Document Viewer */}
      <Pending isOpen={isPendingOpen} onClose={handleClosePending} />

      {/* Delete Dialog */}
      <Suspend
        isOpen={isDeleteOpen}
        onClose={handleCloseDelete}
        onConfirm={() => {
          setIsDeleteOpen(false);
        }}
      />
    </div>
  );
};

export default ManageVetTable;

