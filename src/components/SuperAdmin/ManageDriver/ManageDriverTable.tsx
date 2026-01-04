/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from "react";
import { Eye, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import DriverDetailsView from "./DriverDetailsView";
import Pending from "./Pending";
import Suspend from "./Suspend";
import {
  useGetDriversQuery,
  useGetDriverByIdQuery,
  useApproveDriverMutation,
  useApproveDriverDocumentMutation,
  useDeleteDriverMutation
} from "@/redux/features/driver/driverApi";
import { Driver } from "@/redux/types/driver";

interface DriverUI {
  id: string;
  name: string;
  email: string;
  vehicleType: string;
  trips: string;
  phoneNumber: string;
  address: string;
  status: "Active" | "Pending" | "Inactive";
  driverData: Driver;
}

const ManageDriverTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "PENDING" | "APPROVED" | "REJECTED"
  >("ALL");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isPendingOpen, setIsPendingOpen] = useState(false);
  const [isSuspendOpen, setIsSuspendOpen] = useState(false);
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const [selectedViewMode, setSelectedViewMode] = useState<"view" | "pending" | null>(null);
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const itemsPerPage = 6;

  // API hooks
  const { 
    data: driversResponse, 
    isLoading, 
    error, 
    refetch 
  } = useGetDriversQuery({
    page: currentPage,
    limit: itemsPerPage,
    status: statusFilter !== "ALL" ? statusFilter : undefined,
  });

  // Hook for getting single driver details
  const { 
    data: singleDriverData, 
    refetch: refetchSingleDriver 
  } = useGetDriverByIdQuery(
    selectedDriverId || '',
    { skip: !selectedDriverId }
  );

  const [approveDriver] = useApproveDriverMutation();
  const [approveDriverDocument] = useApproveDriverDocumentMutation();
  const [deleteDriver] = useDeleteDriverMutation();

  // Convert API driver to UI driver
  const convertToUIDriver = (driver: Driver): DriverUI => {
    let uiStatus: "Active" | "Pending" | "Inactive" = "Pending";

    switch (driver.status) {
      case "APPROVED":
        uiStatus = "Active";
        break;
      case "REJECTED":
        uiStatus = "Inactive";
        break;
      case "PENDING":
        uiStatus = "Pending";
        break;
    }

    return {
      id: driver.driverId,
      name: driver.userName || "N/A",
      email: driver.userEmail || "N/A",
      vehicleType: driver.vehicleType || "N/A",
      trips: "N/A",
      phoneNumber: driver.userPhone || "N/A",
      address: driver.address || "N/A",
      status: uiStatus,
      driverData: driver,
    };
  };

  // Get drivers from API response
  const drivers: DriverUI[] = driversResponse?.data
    ? driversResponse.data.map(convertToUIDriver)
    : [];

  const totalPages = Math.max(
    1,
    Math.ceil((driversResponse?.metadata?.total || 0) / itemsPerPage),
  );
  const startIndex = (currentPage - 1) * itemsPerPage;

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
  }, [drivers]);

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
    { label: "Approved", value: "APPROVED" },
    { label: "Pending", value: "PENDING" },
    { label: "Rejected", value: "REJECTED" },
  ];

  const handleViewDriver = (driverId: string) => {
    setSelectedViewMode("view");
    setSelectedDriverId(driverId);
  };

  useEffect(() => {
    if (!selectedDriverId) return;
    if (!selectedViewMode) return;
    if (!singleDriverData?.data) return;

    setIsViewOpen(true);
    setIsPendingOpen(false);
  }, [selectedDriverId, selectedViewMode, singleDriverData?.data]);

  const handleDeleteDriver = (driverId: string) => {
    setSelectedDriverId(driverId);
    setSelectedViewMode(null);
    setIsSuspendOpen(true);
  };

  const handleCloseView = () => {
    setIsViewOpen(false);
    setSelectedDriverId(null);
    setSelectedViewMode(null);
  };

  const handleClosePending = () => {
    setIsPendingOpen(false);
    setSelectedDriverId(null);
    setSelectedViewMode(null);
  };

  const handleCloseSuspend = () => {
    setIsSuspendOpen(false);
    setSelectedDriverId(null);
    setSelectedViewMode(null);
  };

  const handleConfirmSuspend = async () => {
    if (selectedDriverId) {
      try {
        await deleteDriver({ driverId: selectedDriverId }).unwrap();
        refetch(); // Refresh the driver list
        setIsSuspendOpen(false);
        setSelectedDriverId(null);
        setSelectedViewMode(null);
      } catch (error) {
        console.error("Failed to delete driver:", error);
      }
    }
  };

  // Handle driver approval
  const handleApproveDriver = async (driverId: string, approved: boolean) => {
    try {
      await approveDriver({ driverId, approved }).unwrap();
      refetch(); // Refresh the driver list
      if (selectedDriverId === driverId) {
        refetchSingleDriver();
      }
    } catch (error) {
      console.error("Failed to approve/reject driver:", error);
    }
  };

  // Handle document approval
  const handleApproveDocument = async (
    driverId: string,
    type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
    approved: boolean
  ) => {
    try {
      await approveDriverDocument({ driverId, type, approved }).unwrap();
      refetch(); // Refresh the driver list
      if (selectedDriverId === driverId) {
        refetchSingleDriver();
      }
    } catch (error) {
      console.error("Failed to approve/reject document:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Loading drivers...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-8 text-center">
        <div className="text-red-600 mb-2">Failed to load drivers</div>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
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
                  Driver Management
                </h3>
                <p className="text-sm text-gray-600">
                  Current driver management operations
                </p>
              </div>

              {/* Filters Section */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row justify-end gap-3">
                {/* Status Filter */}
                <div className="relative w-full sm:w-auto">
                  <button
                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                    className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-sm transition cursor-pointer"
                  >
                    <span className="text-gray-700 whitespace-nowrap">
                      {statusOptions.find(opt => opt.value === statusFilter)?.label || "All Status"}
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
                            setCurrentPage(1);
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
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Driver Name
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Email Address
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Vehicle Type
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Trips
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Phone Number
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
                        Address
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
                    {drivers.map((driver, index) => (
                      <tr
                        key={driver.id}
                        className={`${index !== drivers.length - 1
                          ? "border-b border-gray-100"
                          : ""
                          } hover:bg-gray-50 transition`}
                      >
                        <td className="px-4 py-3 text-gray-900 font-medium">
                          {driver.name}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {driver.email}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {driver.vehicleType}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {driver.trips}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {driver.phoneNumber}
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {driver.address}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              driver.status
                            )}`}
                          >
                            {driver.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleViewDriver(driver.id)}
                              className="text-blue-600 hover:text-blue-700 transition cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteDriver(driver.id)}
                              className="text-red-600 hover:text-red-700 transition cursor-pointer"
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
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
              <p className="text-sm text-gray-600 text-center sm:text-left order-2 sm:order-1">
                Showing{" "}
                <span className="font-medium">
                  {startIndex + 1} to {Math.min(startIndex + itemsPerPage, driversResponse?.metadata?.total || 0)}
                </span>{" "}
                of <span className="font-medium">{driversResponse?.metadata?.total || 0}</span> entries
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

                {/* Page Numbers */}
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
          </div>
        </div>
      </div>

      {/* Driver Details View Modal */}
      {singleDriverData?.data && (
        <DriverDetailsView
          isOpen={isViewOpen}
          onClose={handleCloseView}
          driver={singleDriverData.data}
          onApproveDriver={handleApproveDriver}
          onApproveDocument={handleApproveDocument}
        />
      )}

      {/* Pending Driver Document Viewer */}
      {singleDriverData?.data && (
        <Pending
          isOpen={isPendingOpen}
          onClose={handleClosePending}
          driver={singleDriverData.data}
          onApproveDocument={handleApproveDocument}
        />
      )}

      {/* Suspend Driver Dialog */}
      <Suspend
        isOpen={isSuspendOpen}
        onClose={handleCloseSuspend}
        onConfirm={handleConfirmSuspend}
        driverName={drivers.find(d => d.id === selectedDriverId)?.name}
      />
    </div>
  );
};

export default ManageDriverTable;

// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState, useRef, useEffect } from "react";
// import { Eye, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
// import DriverDetailsView from "./DriverDetailsView";
// import Pending from "./Pending";
// import Suspend from "./Suspend";
// import {
//   useGetDriversQuery,
//   useGetDriverByIdQuery,
//   useApproveDriverMutation,
//   useApproveDriverDocumentMutation,
//   useDeleteDriverMutation
// } from "@/redux/features/driver/driverApi";
// import { Driver } from "@/redux/types/driver";

// interface DriverUI {
//   id: string;
//   name: string;
//   email: string;
//   vehicleType: string;
//   trips: string;
//   phoneNumber: string;
//   address: string;
//   status: "Active" | "Pending" | "Inactive";
//   driverData: Driver;
// }

// const ManageDriverTable = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [statusFilter, setStatusFilter] = useState<"ALL" | "PENDING" | "APPROVED" | "ACTIVE" | "INACTIVE">("ALL");
//   const [showStatusDropdown, setShowStatusDropdown] = useState(false);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(false);
//   const [isViewOpen, setIsViewOpen] = useState(false);
//   const [isPendingOpen, setIsPendingOpen] = useState(false);
//   const [isSuspendOpen, setIsSuspendOpen] = useState(false);
//   const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const itemsPerPage = 6;

//   // API hooks
//   const { data: driversResponse, isLoading, error, refetch } = useGetDriversQuery({
//     page: currentPage,
//     limit: itemsPerPage,
//     status: statusFilter !== "ALL" ? statusFilter : undefined,
//   });

//   // Hook for getting single driver details
//   const { data: singleDriverData, refetch: refetchSingleDriver } = useGetDriverByIdQuery(
//     selectedDriverId || '',
//     { skip: !selectedDriverId }
//   );

//   const [approveDriver] = useApproveDriverMutation();
//   const [approveDriverDocument] = useApproveDriverDocumentMutation();
//   const [deleteDriver] = useDeleteDriverMutation();

//   // Convert API driver to UI driver
//   const convertToUIDriver = (driver: Driver): DriverUI => {
//     let uiStatus: "Active" | "Pending" | "Inactive" = "Pending";

//     switch (driver.status) {
//       case "APPROVED":
//       case "ACTIVE":
//         uiStatus = "Active";
//         break;
//       case "REJECTED":
//       case "INACTIVE":
//         uiStatus = "Inactive";
//         break;
//       case "PENDING":
//         uiStatus = "Pending";
//         break;
//     }

//     return {
//       id: driver.driverId,
//       name: driver.userName,
//       email: driver.userEmail,
//       vehicleType: driver.vehicleType,
//       trips: "N/A", // You might want to fetch actual trip count from another endpoint
//       phoneNumber: driver.userPhone,
//       address: driver.address,
//       status: uiStatus,
//       driverData: driver,
//     };
//   };

//   // Get drivers from API response
//   const drivers: DriverUI[] = driversResponse?.data
//     ? driversResponse.data.map(convertToUIDriver)
//     : [];

//   const totalPages = Math.ceil((driversResponse?.metadata?.total || 0) / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;

//   // Scroll Logic
//   const checkScrollButtons = () => {
//     if (tableContainerRef.current) {
//       const { scrollLeft, scrollWidth, clientWidth } = tableContainerRef.current;
//       setCanScrollLeft(scrollLeft > 5);
//       setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
//     }
//   };

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       checkScrollButtons();
//     }, 100);

//     const handleResize = () => {
//       checkScrollButtons();
//     };

//     window.addEventListener("resize", handleResize);

//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener("resize", handleResize);
//     };
//   }, [drivers]);

//   const scroll = (direction: "left" | "right") => {
//     if (tableContainerRef.current) {
//       const scrollAmount = 300;
//       tableContainerRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//       setTimeout(checkScrollButtons, 350);
//     }
//   };

//   const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
//   const handleNext = () =>
//     setCurrentPage((prev) => Math.min(prev + 1, totalPages));

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Active":
//         return "bg-green-100 text-green-700";
//       case "Pending":
//         return "bg-orange-100 text-orange-700";
//       case "Inactive":
//         return "bg-gray-100 text-gray-700";
//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   const statusOptions = [
//     { label: "All Status", value: "ALL" },
//     { label: "Active", value: "ACTIVE" },
//     { label: "Pending", value: "PENDING" },
//     { label: "Inactive", value: "INACTIVE" },
//   ];

//   const handleViewDriver = async (driverId: string) => {
//     setSelectedDriverId(driverId);
//     try {
//       await refetchSingleDriver();
//       const driver = drivers.find(d => d.id === driverId);
//       if (driver?.status === "Pending") {
//         setIsPendingOpen(true);
//       } else {
//         setIsViewOpen(true);
//       }
//     } catch (error) {
//       console.error("Failed to fetch driver details:", error);
//     }
//   };

//   const handleDeleteDriver = (driverId: string) => {
//     setSelectedDriverId(driverId);
//     setIsSuspendOpen(true);
//   };

//   const handleCloseView = () => {
//     setIsViewOpen(false);
//     setSelectedDriverId(null);
//   };

//   const handleClosePending = () => {
//     setIsPendingOpen(false);
//     setSelectedDriverId(null);
//   };

//   const handleCloseSuspend = () => {
//     setIsSuspendOpen(false);
//     setSelectedDriverId(null);
//   };

//   const handleConfirmSuspend = async () => {
//     if (selectedDriverId) {
//       try {
//         await deleteDriver({ driverId: selectedDriverId }).unwrap();
//         refetch(); // Refresh the driver list
//         setIsSuspendOpen(false);
//         setSelectedDriverId(null);
//       } catch (error) {
//         console.error("Failed to delete driver:", error);
//       }
//     }
//   };

//   // Handle driver approval
//   const handleApproveDriver = async (driverId: string, approved: boolean) => {
//     try {
//       await approveDriver({ driverId, approved }).unwrap();
//       refetch(); // Refresh the driver list
//       if (selectedDriverId === driverId) {
//         refetchSingleDriver();
//       }
//     } catch (error) {
//       console.error("Failed to approve/reject driver:", error);
//     }
//   };

//   // Handle document approval
//   const handleApproveDocument = async (
//     driverId: string,
//     type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
//     approved: boolean
//   ) => {
//     try {
//       await approveDriverDocument({ driverId, type, approved }).unwrap();
//       refetch(); // Refresh the driver list
//       if (selectedDriverId === driverId) {
//         refetchSingleDriver();
//       }
//     } catch (error) {
//       console.error("Failed to approve/reject document:", error);
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="w-full p-8 text-center">
//         <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//         <p className="mt-2 text-gray-600">Loading drivers...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="w-full p-8 text-center">
//         <div className="text-red-600 mb-2">Failed to load drivers</div>
//         <button
//           onClick={() => refetch()}
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="p-5 border border-[#E4E4E4] rounded-lg">
//         <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
//           <div className="xl:col-span-4 w-full">
//             {/* Header Section */}
//             <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 w-full mb-5">
//               {/* Title */}
//               <div className="w-full sm:w-auto">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-1">
//                   Driver Management
//                 </h3>
//                 <p className="text-sm text-gray-600">
//                   Current driver management operations
//                 </p>
//               </div>

//               {/* Filters Section */}
//               <div className="w-full sm:w-auto flex flex-col sm:flex-row justify-end gap-3">
//                 {/* Status Filter */}
//                 <div className="relative w-full sm:w-auto">
//                   <button
//                     onClick={() => setShowStatusDropdown(!showStatusDropdown)}
//                     className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-sm transition cursor-pointer"
//                   >
//                     <span className="text-gray-700 whitespace-nowrap">
//                       {statusOptions.find(opt => opt.value === statusFilter)?.label || "All Status"}
//                     </span>
//                     <svg
//                       className="w-4 h-4 text-gray-600"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M19 9l-7 7-7-7"
//                       />
//                     </svg>
//                   </button>

//                   {showStatusDropdown && (
//                     <div className="absolute top-full mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
//                       {statusOptions.map((option) => (
//                         <button
//                           key={option.value}
//                           onClick={() => {
//                             setStatusFilter(option.value as any);
//                             setShowStatusDropdown(false);
//                             setCurrentPage(1); // Reset to first page when filter changes
//                           }}
//                           className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition cursor-pointer"
//                         >
//                           {option.label}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Table Section */}
//             <div className="overflow-x-auto rounded-lg border border-gray-200">
//               <div
//                 ref={tableContainerRef}
//                 onScroll={checkScrollButtons}
//                 className="overflow-x-auto"
//                 style={{
//                   WebkitOverflowScrolling: "touch",
//                   scrollbarWidth: "thin",
//                   scrollbarColor: "#9CA3AF #F3F4F6",
//                 }}
//               >
//                 <table className="min-w-[900px] w-full text-sm">
//                   <thead className="bg-gray-100 border-b border-gray-200">
//                     <tr>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Driver Name
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Email Address
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Vehicle Type
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Trips
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Phone Number
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Address
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Status
//                       </th>
//                       <th className="px-4 py-3 text-center font-semibold text-gray-700 text-xs">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white">
//                     {drivers.map((driver, index) => (
//                       <tr
//                         key={driver.id}
//                         className={`${index !== drivers.length - 1
//                           ? "border-b border-gray-100"
//                           : ""
//                           } hover:bg-gray-50 transition`}
//                       >
//                         <td className="px-4 py-3 text-gray-900 font-medium">
//                           {driver.name}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.email}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.vehicleType}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.trips}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.phoneNumber}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.address}
//                         </td>
//                         <td className="px-4 py-3">
//                           <span
//                             className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                               driver.status
//                             )}`}
//                           >
//                             {driver.status}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3">
//                           <div className="flex items-center justify-center gap-2">
//                             <button
//                               onClick={() => handleViewDriver(driver.id)}
//                               className="text-blue-600 hover:text-blue-700 transition cursor-pointer"
//                             >
//                               <Eye className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteDriver(driver.id)}
//                               className="text-red-600 hover:text-red-700 transition cursor-pointer"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Scroll Navigation Buttons - Mobile */}
//             <div className="flex justify-center items-center gap-2 mt-4 mb-4 lg:hidden">
//               <button
//                 onClick={() => scroll("left")}
//                 disabled={!canScrollLeft}
//                 className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollLeft
//                   ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
//                   : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                   }`}
//               >
//                 <ChevronLeft className="w-4 h-4" />
//                 <span>Left</span>
//               </button>
//               <button
//                 onClick={() => scroll("right")}
//                 disabled={!canScrollRight}
//                 className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollRight
//                   ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
//                   : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                   }`}
//               >
//                 <span>Right</span>
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>

//             {/* Pagination */}
//             <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
//               <p className="text-sm text-gray-600 text-center sm:text-left order-2 sm:order-1">
//                 Showing{" "}
//                 <span className="font-medium">
//                   {startIndex + 1} to {Math.min(startIndex + itemsPerPage, driversResponse?.metadata?.total || 0)}
//                 </span>{" "}
//                 of <span className="font-medium">{driversResponse?.metadata?.total || 0}</span> entries
//               </p>
//               <div className="flex items-center gap-2 order-1 sm:order-2">
//                 <button
//                   onClick={handlePrev}
//                   disabled={currentPage === 1}
//                   className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === 1
//                     ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
//                     : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
//                     }`}
//                 >
//                   Prev
//                 </button>

//                 {/* Page Numbers */}
//                 <div className="flex items-center gap-1">
//                   {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                     let pageNum;
//                     if (totalPages <= 5) {
//                       pageNum = i + 1;
//                     } else if (currentPage <= 3) {
//                       pageNum = i + 1;
//                     } else if (currentPage >= totalPages - 2) {
//                       pageNum = totalPages - 4 + i;
//                     } else {
//                       pageNum = currentPage - 2 + i;
//                     }

//                     return (
//                       <button
//                         key={pageNum}
//                         onClick={() => setCurrentPage(pageNum)}
//                         className={`w-8 h-8 rounded-lg text-sm font-medium transition cursor-pointer ${currentPage === pageNum
//                           ? "bg-blue-600 text-white"
//                           : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
//                           }`}
//                       >
//                         {pageNum}
//                       </button>
//                     );
//                   })}
//                 </div>

//                 <button
//                   onClick={handleNext}
//                   disabled={currentPage === totalPages}
//                   className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === totalPages
//                     ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
//                     : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
//                     }`}
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Driver Details View Modal (for Active/Inactive drivers) */}
//       {singleDriverData?.data && (
//         <DriverDetailsView
//           isOpen={isViewOpen}
//           onClose={handleCloseView}
//           driver={singleDriverData.data}
//           onApproveDriver={handleApproveDriver}
//           onApproveDocument={handleApproveDocument}
//         />
//       )}

//       {/* Pending Driver Document Viewer (for Pending drivers) */}
//       {singleDriverData?.data && (
//         <Pending
//           isOpen={isPendingOpen}
//           onClose={handleClosePending}
//           driver={singleDriverData.data}
//           onApproveDocument={handleApproveDocument}
//         />
//       )}

//       {/* Suspend Driver Dialog */}
//       <Suspend
//         isOpen={isSuspendOpen}
//         onClose={handleCloseSuspend}
//         onConfirm={handleConfirmSuspend}
//         driverName={drivers.find(d => d.id === selectedDriverId)?.name}
//       />
//     </div>
//   );
// };

// export default ManageDriverTable;
/* eslint-disable @typescript-eslint/no-unused-vars */
// import { useState, useRef, useEffect } from "react";
// import { Eye, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
// import DriverDetailsView from "./DriverDetailsView";
// import Pending from "./Pending";
// import Suspend from "./Suspend";

// interface Driver {
//   id: string;
//   name: string;
//   email: string;
//   vehicleType: string;
//   trips: string;
//   phoneNumber: string;
//   address: string;
//   status: "Active" | "Pending" | "Inactive";
// }

// const ManageDriverTable = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [statusFilter, setStatusFilter] = useState("All Status");
//   const [showStatusDropdown, setShowStatusDropdown] = useState(false);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(false);
//   const [isViewOpen, setIsViewOpen] = useState(false);
//   const [isPendingOpen, setIsPendingOpen] = useState(false);
//   const [isSuspendOpen, setIsSuspendOpen] = useState(false);
//   const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const itemsPerPage = 6;

//   // Mock Data
//   const drivers: Driver[] = [
//     {
//       id: "1",
//       name: "Sarah Johnson",
//       email: "sarah.johnson@gmail.com",
//       vehicleType: "SUV",
//       trips: "N/A",
//       phoneNumber: "+1 123 456 789",
//       address: "123 Oakwood Lane Indianapolis, CA 90210",
//       status: "Pending",
//     },
//     {
//       id: "2",
//       name: "Mike Davis",
//       email: "mike.davis@gmail.com",
//       vehicleType: "Van",
//       trips: "80",
//       phoneNumber: "+1 123 456 789",
//       address: "456 Elm Street Brownsville, TX 78501",
//       status: "Active",
//     },
//     {
//       id: "3",
//       name: "Lisa Martinez",
//       email: "lisa.martinez@gmail.com",
//       vehicleType: "Truck",
//       trips: "40",
//       phoneNumber: "+1 123 456 789",
//       address: "789 Maple Avenue Hialeah, NJ 07030",
//       status: "Active",
//     },
//     {
//       id: "4",
//       name: "John Smith",
//       email: "john.smith@gmail.com",
//       vehicleType: "Van",
//       trips: "55",
//       phoneNumber: "+1 123 456 789",
//       address: "101 Pinecrest Road Greenfield, IL 62210",
//       status: "Active",
//     },
//     {
//       id: "5",
//       name: "Emily Brown",
//       email: "emily.brown@gmail.com",
//       vehicleType: "Truck",
//       trips: "85",
//       phoneNumber: "+1 123 456 789",
//       address: "303 Cedar Crescent Morristown, NY 10901",
//       status: "Active",
//     },
//     {
//       id: "6",
//       name: "David Wilson",
//       email: "david.wilson@gmail.com",
//       vehicleType: "Truck",
//       trips: "90",
//       phoneNumber: "+1 123 456 789",
//       address: "202 Birchwood Drive Lakeside, FL 32323",
//       status: "Active",
//     },
//   ];

//   const totalPages = Math.ceil(drivers.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const currentDrivers = drivers.slice(startIndex, startIndex + itemsPerPage);

//   // Scroll Logic
//   const checkScrollButtons = () => {
//     if (tableContainerRef.current) {
//       const { scrollLeft, scrollWidth, clientWidth } = tableContainerRef.current;
//       setCanScrollLeft(scrollLeft > 5);
//       setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
//     }
//   };

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       checkScrollButtons();
//     }, 100);

//     const handleResize = () => {
//       checkScrollButtons();
//     };

//     window.addEventListener("resize", handleResize);

//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener("resize", handleResize);
//     };
//   }, [currentDrivers]);

//   const scroll = (direction: "left" | "right") => {
//     if (tableContainerRef.current) {
//       const scrollAmount = 300;
//       tableContainerRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//       setTimeout(checkScrollButtons, 350);
//     }
//   };

//   const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
//   const handleNext = () =>
//     setCurrentPage((prev) => Math.min(prev + 1, totalPages));

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Active":
//         return "bg-green-100 text-green-700";
//       case "Pending":
//         return "bg-orange-100 text-orange-700";
//       case "Inactive":
//         return "bg-gray-100 text-gray-700";
//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   const statusOptions = ["All Status", "Active", "Pending", "Inactive"];

//   const handleViewDriver = (driver: Driver) => {
//     setSelectedDriver(driver);
//     // If driver status is Pending, open Pending dialog, otherwise open DriverDetailsView
//     if (driver.status === "Pending") {
//       setIsPendingOpen(true);
//     } else {
//       setIsViewOpen(true);
//     }
//   };

//   const handleDeleteDriver = (driver: Driver) => {
//     setSelectedDriver(driver);
//     setIsSuspendOpen(true);
//   };

//   const handleCloseView = () => {
//     setIsViewOpen(false);
//     setSelectedDriver(null);
//   };

//   const handleClosePending = () => {
//     setIsPendingOpen(false);
//     setSelectedDriver(null);
//   };

//   const handleCloseSuspend = () => {
//     setIsSuspendOpen(false);
//     setSelectedDriver(null);
//   };

//   const handleConfirmSuspend = () => {
//     console.log("Driver suspended:", selectedDriver?.name);
//     setIsSuspendOpen(false);
//     setSelectedDriver(null);
//     // Add your suspend logic here
//   };

//   return (
//     <div className="w-full">
//       <div className="p-5 border border-[#E4E4E4] rounded-lg">
//         <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
//           <div className="xl:col-span-4 w-full">
//             {/* Header Section */}
//             <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 w-full mb-5">
//   {/* Title */}
//   <div className="w-full sm:w-auto">
//     <h3 className="text-lg font-semibold text-gray-900 mb-1">
//       Driver Management
//     </h3>
//     <p className="text-sm text-gray-600">
//       Current driver management operations
//     </p>
//   </div>

//   {/* Filters Section */}
//   <div className="w-full sm:w-auto flex flex-col sm:flex-row justify-end gap-3">
//     {/* Status Filter */}
//     <div className="relative w-full sm:w-auto">
//       <button
//         onClick={() => setShowStatusDropdown(!showStatusDropdown)}
//         className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-sm transition cursor-pointer"
//       >
//         <span className="text-gray-700 whitespace-nowrap">{statusFilter}</span>
//         <svg
//           className="w-4 h-4 text-gray-600"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M19 9l-7 7-7-7"
//           />
//         </svg>
//       </button>

//       {showStatusDropdown && (
//         <div className="absolute top-full mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
//           {statusOptions.map((option) => (
//             <button
//               key={option}
//               onClick={() => {
//                 setStatusFilter(option);
//                 setShowStatusDropdown(false);
//               }}
//               className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition cursor-pointer"
//             >
//               {option}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   </div>
// </div>




//             {/* Table Section */}
//             <div className="overflow-x-auto rounded-lg border border-gray-200">
//               <div
//                 ref={tableContainerRef}
//                 onScroll={checkScrollButtons}
//                 className="overflow-x-auto"
//                 style={{
//                   WebkitOverflowScrolling: "touch",
//                   scrollbarWidth: "thin",
//                   scrollbarColor: "#9CA3AF #F3F4F6",
//                 }}
//               >
//                 <table className="min-w-[900px] w-full text-sm">
//                   <thead className="bg-gray-100 border-b border-gray-200">
//                     <tr>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Driver Name
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Email Address
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Vehicle Type
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Trips
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Phone Number
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Address
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Status
//                       </th>
//                       <th className="px-4 py-3 text-center font-semibold text-gray-700 text-xs">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white">
//                     {currentDrivers.map((driver, index) => (
//                       <tr
//                         key={driver.id}
//                         className={`${index !== currentDrivers.length - 1
//                             ? "border-b border-gray-100"
//                             : ""
//                           } hover:bg-gray-50 transition`}
//                       >
//                         <td className="px-4 py-3 text-gray-900 font-medium">
//                           {driver.name}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.email}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.vehicleType}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.trips}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.phoneNumber}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.address}
//                         </td>
//                         <td className="px-4 py-3">
//                           <span
//                             className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                               driver.status
//                             )}`}
//                           >
//                             {driver.status}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3">
//                           <div className="flex items-center justify-center gap-2">
//                             <button
//                               onClick={() => handleViewDriver(driver)}
//                               className="text-blue-600 hover:text-blue-700 transition cursor-pointer"
//                             >
//                               <Eye className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteDriver(driver)}
//                               className="text-red-600 hover:text-red-700 transition cursor-pointer"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Scroll Navigation Buttons - Mobile */}
//             <div className="flex justify-center items-center gap-2 mt-4 mb-4 lg:hidden">
//               <button
//                 onClick={() => scroll("left")}
//                 disabled={!canScrollLeft}
//                 className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollLeft
//                     ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
//                     : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                   }`}
//               >
//                 <ChevronLeft className="w-4 h-4" />
//                 <span>Left</span>
//               </button>
//               <button
//                 onClick={() => scroll("right")}
//                 disabled={!canScrollRight}
//                 className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollRight
//                     ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
//                     : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                   }`}
//               >
//                 <span>Right</span>
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>

//             {/* Pagination */}
//             <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
//               <p className="text-sm text-gray-600 text-center sm:text-left order-2 sm:order-1">
//                 Showing{" "}
//                 <span className="font-medium">
//                   {startIndex + 1} to {Math.min(startIndex + itemsPerPage, drivers.length)}
//                 </span>{" "}
//                 of <span className="font-medium">{drivers.length}</span> entries
//               </p>
//               <div className="flex items-center gap-2 order-1 sm:order-2">
//                 <button
//                   onClick={handlePrev}
//                   disabled={currentPage === 1}
//                   className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === 1
//                       ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
//                       : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
//                     }`}
//                 >
//                   Prev
//                 </button>

//                 {/* Page Numbers */}
//                 <div className="flex items-center gap-1">
//                   {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                     let pageNum;
//                     if (totalPages <= 5) {
//                       pageNum = i + 1;
//                     } else if (currentPage <= 3) {
//                       pageNum = i + 1;
//                     } else if (currentPage >= totalPages - 2) {
//                       pageNum = totalPages - 4 + i;
//                     } else {
//                       pageNum = currentPage - 2 + i;
//                     }

//                     return (
//                       <button
//                         key={pageNum}
//                         onClick={() => setCurrentPage(pageNum)}
//                         className={`w-8 h-8 rounded-lg text-sm font-medium transition cursor-pointer ${currentPage === pageNum
//                             ? "bg-blue-600 text-white"
//                             : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
//                           }`}
//                       >
//                         {pageNum}
//                       </button>
//                     );
//                   })}
//                 </div>

//                 <button
//                   onClick={handleNext}
//                   disabled={currentPage === totalPages}
//                   className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === totalPages
//                       ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
//                       : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
//                     }`}
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Driver Details View Modal (for Active/Inactive drivers) */}
//       <DriverDetailsView
//         isOpen={isViewOpen}
//         onClose={handleCloseView}
//         driver={selectedDriver}
//       />

//       {/* Pending Driver Document Viewer (for Pending drivers) */}
//       <Pending
//         isOpen={isPendingOpen}
//         onClose={handleClosePending}
//       />

//       {/* Suspend Driver Dialog */}
//       <Suspend
//         isOpen={isSuspendOpen}
//         onClose={handleCloseSuspend}
//         onConfirm={handleConfirmSuspend}
//         driverName={selectedDriver?.name}
//       />
//     </div>
//   );
// };

// export default ManageDriverTable;
// import { useState, useRef, useEffect } from "react";
// import { Eye, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
// import DriverDetailsView from "./DriverDetailsView";
// import Pending from "./Pending";
// import Suspend from "./Suspend";
// import {
//   useGetDriversQuery,
//   useApproveDriverMutation,
//   useApproveDriverDocumentMutation,
//   useDeleteDriverMutation
// } from "@/redux/features/driver/driverApi";
// import { Driver } from "@/redux/types/driver";

// interface DriverUI {
//   id: string;
//   name: string;
//   email: string;
//   vehicleType: string;
//   trips: string;
//   phoneNumber: string;
//   address: string;
//   status: "Active" | "Pending" | "Inactive";
//   driverData: Driver; // Store original API data
// }

// const ManageDriverTable = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [statusFilter, setStatusFilter] = useState<"ALL" | "PENDING" | "APPROVED" | "ACTIVE" | "INACTIVE">("ALL");
//   const [showStatusDropdown, setShowStatusDropdown] = useState(false);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(false);
//   const [isViewOpen, setIsViewOpen] = useState(false);
//   const [isPendingOpen, setIsPendingOpen] = useState(false);
//   const [isSuspendOpen, setIsSuspendOpen] = useState(false);
//   const [selectedDriver, setSelectedDriver] = useState<DriverUI | null>(null);
//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const itemsPerPage = 6;

//   // API hooks
//   const { data: driversResponse, isLoading, error, refetch } = useGetDriversQuery({
//     page: currentPage,
//     limit: itemsPerPage,
//     status: statusFilter !== "ALL" ? statusFilter : undefined,
//   });

//   const [approveDriver] = useApproveDriverMutation();
//   const [approveDriverDocument] = useApproveDriverDocumentMutation();
//   const [deleteDriver] = useDeleteDriverMutation();

//   // Convert API driver to UI driver
//   const convertToUIDriver = (driver: Driver): DriverUI => {
//     let uiStatus: "Active" | "Pending" | "Inactive" = "Pending";

//     switch (driver.status) {
//       case "APPROVED":
//       case "ACTIVE":
//         uiStatus = "Active";
//         break;
//       case "REJECTED":
//       case "INACTIVE":
//         uiStatus = "Inactive";
//         break;
//       case "PENDING":
//         uiStatus = "Pending";
//         break;
//     }

//     return {
//       id: driver.driverId,
//       name: driver.userName,
//       email: driver.userEmail,
//       vehicleType: driver.vehicleType,
//       trips: "N/A", // You might want to fetch actual trip count from another endpoint
//       phoneNumber: driver.userPhone,
//       address: driver.address,
//       status: uiStatus,
//       driverData: driver,
//     };
//   };

//   // Get drivers from API response
//   const drivers: DriverUI[] = driversResponse?.data
//     ? driversResponse.data.map(convertToUIDriver)
//     : [];

//   const totalPages = Math.ceil((driversResponse?.metadata?.total || 0) / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;

//   // Scroll Logic
//   const checkScrollButtons = () => {
//     if (tableContainerRef.current) {
//       const { scrollLeft, scrollWidth, clientWidth } = tableContainerRef.current;
//       setCanScrollLeft(scrollLeft > 5);
//       setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
//     }
//   };

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       checkScrollButtons();
//     }, 100);

//     const handleResize = () => {
//       checkScrollButtons();
//     };

//     window.addEventListener("resize", handleResize);

//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener("resize", handleResize);
//     };
//   }, [drivers]);

//   const scroll = (direction: "left" | "right") => {
//     if (tableContainerRef.current) {
//       const scrollAmount = 300;
//       tableContainerRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//       setTimeout(checkScrollButtons, 350);
//     }
//   };

//   const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
//   const handleNext = () =>
//     setCurrentPage((prev) => Math.min(prev + 1, totalPages));

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Active":
//         return "bg-green-100 text-green-700";
//       case "Pending":
//         return "bg-orange-100 text-orange-700";
//       case "Inactive":
//         return "bg-gray-100 text-gray-700";
//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   const statusOptions = [
//     { label: "All Status", value: "ALL" },
//     { label: "Active", value: "ACTIVE" },
//     { label: "Pending", value: "PENDING" },
//     { label: "Inactive", value: "INACTIVE" },
//   ];

//   const handleViewDriver = (driver: DriverUI) => {
//     setSelectedDriver(driver);
//     if (driver.status === "Pending") {
//       setIsPendingOpen(true);
//     } else {
//       setIsViewOpen(true);
//     }
//   };

//   const handleDeleteDriver = (driver: DriverUI) => {
//     setSelectedDriver(driver);
//     setIsSuspendOpen(true);
//   };

//   const handleCloseView = () => {
//     setIsViewOpen(false);
//     setSelectedDriver(null);
//   };

//   const handleClosePending = () => {
//     setIsPendingOpen(false);
//     setSelectedDriver(null);
//   };

//   const handleCloseSuspend = () => {
//     setIsSuspendOpen(false);
//     setSelectedDriver(null);
//   };

//   const handleConfirmSuspend = async () => {
//     if (selectedDriver) {
//       try {
//         await deleteDriver({ driverId: selectedDriver.id }).unwrap();
//         refetch(); // Refresh the driver list
//         setIsSuspendOpen(false);
//         setSelectedDriver(null);
//       } catch (error) {
//         console.error("Failed to delete driver:", error);
//       }
//     }
//   };

//   // Handle driver approval
//   const handleApproveDriver = async (driverId: string, approved: boolean) => {
//     try {
//       await approveDriver({ driverId, approved }).unwrap();
//       refetch(); // Refresh the driver list
//     } catch (error) {
//       console.error("Failed to approve/reject driver:", error);
//     }
//   };

//   // Handle document approval
//   const handleApproveDocument = async (
//     driverId: string,
//     type: "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "TRANSPORT_CERTIFICATE",
//     approved: boolean
//   ) => {
//     try {
//       await approveDriverDocument({ driverId, type, approved }).unwrap();
//       refetch(); // Refresh the driver list
//     } catch (error) {
//       console.error("Failed to approve/reject document:", error);
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="w-full p-8 text-center">
//         <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//         <p className="mt-2 text-gray-600">Loading drivers...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="w-full p-8 text-center">
//         <div className="text-red-600 mb-2">Failed to load drivers</div>
//         <button
//           onClick={() => refetch()}
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="p-5 border border-[#E4E4E4] rounded-lg">
//         <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
//           <div className="xl:col-span-4 w-full">
//             {/* Header Section */}
//             <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 w-full mb-5">
//               {/* Title */}
//               <div className="w-full sm:w-auto">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-1">
//                   Driver Management
//                 </h3>
//                 <p className="text-sm text-gray-600">
//                   Current driver management operations
//                 </p>
//               </div>

//               {/* Filters Section */}
//               <div className="w-full sm:w-auto flex flex-col sm:flex-row justify-end gap-3">
//                 {/* Status Filter */}
//                 <div className="relative w-full sm:w-auto">
//                   <button
//                     onClick={() => setShowStatusDropdown(!showStatusDropdown)}
//                     className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-sm transition cursor-pointer"
//                   >
//                     <span className="text-gray-700 whitespace-nowrap">
//                       {statusOptions.find(opt => opt.value === statusFilter)?.label || "All Status"}
//                     </span>
//                     <svg
//                       className="w-4 h-4 text-gray-600"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M19 9l-7 7-7-7"
//                       />
//                     </svg>
//                   </button>

//                   {showStatusDropdown && (
//                     <div className="absolute top-full mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
//                       {statusOptions.map((option) => (
//                         <button
//                           key={option.value}
//                           onClick={() => {
//                             setStatusFilter(option.value as any);
//                             setShowStatusDropdown(false);
//                             setCurrentPage(1); // Reset to first page when filter changes
//                           }}
//                           className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition cursor-pointer"
//                         >
//                           {option.label}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Table Section */}
//             <div className="overflow-x-auto rounded-lg border border-gray-200">
//               <div
//                 ref={tableContainerRef}
//                 onScroll={checkScrollButtons}
//                 className="overflow-x-auto"
//                 style={{
//                   WebkitOverflowScrolling: "touch",
//                   scrollbarWidth: "thin",
//                   scrollbarColor: "#9CA3AF #F3F4F6",
//                 }}
//               >
//                 <table className="min-w-[900px] w-full text-sm">
//                   <thead className="bg-gray-100 border-b border-gray-200">
//                     <tr>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Driver Name
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Email Address
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Vehicle Type
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Trips
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Phone Number
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Address
//                       </th>
//                       <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">
//                         Status
//                       </th>
//                       <th className="px-4 py-3 text-center font-semibold text-gray-700 text-xs">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white">
//                     {drivers.map((driver, index) => (
//                       <tr
//                         key={driver.id}
//                         className={`${index !== drivers.length - 1
//                           ? "border-b border-gray-100"
//                           : ""
//                           } hover:bg-gray-50 transition`}
//                       >
//                         <td className="px-4 py-3 text-gray-900 font-medium">
//                           {driver.name}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.email}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.vehicleType}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.trips}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.phoneNumber}
//                         </td>
//                         <td className="px-4 py-3 text-gray-600">
//                           {driver.address}
//                         </td>
//                         <td className="px-4 py-3">
//                           <span
//                             className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
//                               driver.status
//                             )}`}
//                           >
//                             {driver.status}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3">
//                           <div className="flex items-center justify-center gap-2">
//                             <button
//                               onClick={() => handleViewDriver(driver)}
//                               className="text-blue-600 hover:text-blue-700 transition cursor-pointer"
//                             >
//                               <Eye className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteDriver(driver)}
//                               className="text-red-600 hover:text-red-700 transition cursor-pointer"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Scroll Navigation Buttons - Mobile */}
//             <div className="flex justify-center items-center gap-2 mt-4 mb-4 lg:hidden">
//               <button
//                 onClick={() => scroll("left")}
//                 disabled={!canScrollLeft}
//                 className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollLeft
//                   ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
//                   : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                   }`}
//               >
//                 <ChevronLeft className="w-4 h-4" />
//                 <span>Left</span>
//               </button>
//               <button
//                 onClick={() => scroll("right")}
//                 disabled={!canScrollRight}
//                 className={`flex items-center justify-center gap-1 px-3 py-2 border rounded-lg text-xs font-medium transition min-w-20 ${canScrollRight
//                   ? "bg-blue-600 text-white hover:bg-blue-700 border-blue-600 cursor-pointer"
//                   : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                   }`}
//               >
//                 <span>Right</span>
//                 <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>

//             {/* Pagination */}
//             <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
//               <p className="text-sm text-gray-600 text-center sm:text-left order-2 sm:order-1">
//                 Showing{" "}
//                 <span className="font-medium">
//                   {startIndex + 1} to {Math.min(startIndex + itemsPerPage, driversResponse?.metadata?.total || 0)}
//                 </span>{" "}
//                 of <span className="font-medium">{driversResponse?.metadata?.total || 0}</span> entries
//               </p>
//               <div className="flex items-center gap-2 order-1 sm:order-2">
//                 <button
//                   onClick={handlePrev}
//                   disabled={currentPage === 1}
//                   className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === 1
//                     ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
//                     : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
//                     }`}
//                 >
//                   Prev
//                 </button>

//                 {/* Page Numbers */}
//                 <div className="flex items-center gap-1">
//                   {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                     let pageNum;
//                     if (totalPages <= 5) {
//                       pageNum = i + 1;
//                     } else if (currentPage <= 3) {
//                       pageNum = i + 1;
//                     } else if (currentPage >= totalPages - 2) {
//                       pageNum = totalPages - 4 + i;
//                     } else {
//                       pageNum = currentPage - 2 + i;
//                     }

//                     return (
//                       <button
//                         key={pageNum}
//                         onClick={() => setCurrentPage(pageNum)}
//                         className={`w-8 h-8 rounded-lg text-sm font-medium transition cursor-pointer ${currentPage === pageNum
//                           ? "bg-blue-600 text-white"
//                           : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
//                           }`}
//                       >
//                         {pageNum}
//                       </button>
//                     );
//                   })}
//                 </div>

//                 <button
//                   onClick={handleNext}
//                   disabled={currentPage === totalPages}
//                   className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition ${currentPage === totalPages
//                     ? "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200"
//                     : "hover:bg-gray-100 bg-white text-gray-700 border-gray-300 cursor-pointer"
//                     }`}
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Driver Details View Modal (for Active/Inactive drivers) */}
//       <DriverDetailsView
//         isOpen={isViewOpen}
//         onClose={handleCloseView}
//         driver={selectedDriver}
//       />

//       {/* Pending Driver Document Viewer (for Pending drivers) */}
//       <Pending
//         isOpen={isPendingOpen}
//         onClose={handleClosePending}
//       />
//       <Suspend
//         isOpen={isSuspendOpen}
//         onClose={handleCloseSuspend}
//         onConfirm={handleConfirmSuspend}
//         driverName={selectedDriver?.name}
//       />
//     </div>
//   );
// };

// export default ManageDriverTable;