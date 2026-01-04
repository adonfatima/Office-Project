import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useGetVetAppointmentsQuery,
  useUpdateAppointmentStatusMutation,
} from "@/redux/features/AppointmentActivity/AppointmentActivityApi";
import { Appointment } from "@/redux/types/AppointmentActivityTypes";
import { useDebounce } from "use-debounce";

// Helper function to format date
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .replace(",", " -");
};

// Helper function to truncate ID for display
const truncateId = (id: string) => {
  return id ? `${id.substring(0, 8)}...` : "N/A";
};

// Safe accessor functions
const getAnimalName = (appointment: Appointment) => {
  if (!appointment?.animalInfo?.name) return "N/A";
  const breed = appointment.animalInfo.breed
    ? ` (${appointment.animalInfo.breed})`
    : "";
  return `${appointment.animalInfo.name}${breed}`;
};

const getShelterName = (appointment: Appointment) => {
  return appointment?.shelterInfo?.name || "N/A";
};

const getAnimalAge = (appointment: Appointment) => {
  const age = appointment?.animalInfo?.age;
  return age !== undefined ? `${age} years` : "N/A";
};

const getAnimalWeight = (appointment: Appointment) => {
  const weight = appointment?.animalInfo?.weight;
  return weight !== undefined ? `${weight} kg` : "N/A";
};

const getAnimalGender = (appointment: Appointment) => {
  return appointment?.animalInfo?.gender || "N/A";
};

const getAnimalSpecies = (appointment: Appointment) => {
  return appointment?.animalInfo?.species || "N/A";
};

const getSpecialNeeds = (appointment: Appointment) => {
  return appointment?.animalInfo?.specialNeeds || "";
};

const getTransportNote = (appointment: Appointment) => {
  return appointment?.transportInfo?.transportNote || "";
};

interface Filters {
  page: number;
  limit: number;
  search: string;
  dateFilter: string;
}

const AppoinmentTable: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({
    page: 1,
    limit: 10,
    search: "",
    dateFilter: "ALL",
  });

  // Separate state for search input
  const [searchInput, setSearchInput] = useState("");

  // Debounce the search input (500ms delay)
  const [debouncedSearch] = useDebounce(searchInput, 500);

  const [openProfile, setOpenProfile] = useState<Appointment | null>(null);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);

  // Update filters when debounced search changes
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: debouncedSearch,
      page: 1, // Reset to first page when search changes
    }));
  }, [debouncedSearch]);

  // Use the API queries with debounced search
  const {
    data: appointmentsData,
    isLoading,
    refetch,
    isFetching,
  } = useGetVetAppointmentsQuery({
    page: filters.page,
    limit: filters.limit,
    search: filters.search, // This uses the debounced search value
    dateFilter: filters.dateFilter,
  });

  const [updateAppointmentStatus] = useUpdateAppointmentStatusMutation();

  // Extract appointments from the RTK Query response
  const appointments = appointmentsData?.data || [];
  const totalPages = appointmentsData?.metadata?.totalPage || 1;
  const totalEntries = appointmentsData?.metadata?.total || 0;
  const showingFrom = (filters.page - 1) * filters.limit + 1;
  const showingTo = Math.min(filters.page * filters.limit, totalEntries);

  const handlePrev = () => {
    if (filters.page > 1) {
      setFilters((prev) => ({ ...prev, page: prev.page - 1 }));
    }
  };

  const handleNext = () => {
    if (filters.page < totalPages) {
      setFilters((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  };

  const handleView = (appointment: Appointment) => {
    setOpenProfile(appointment);
  };

  const handleStatusUpdate = async (
    status: "COMPLETED" | "MISSED" | "CANCELLED"
  ) => {
    if (!openProfile) return;

    try {
      await updateAppointmentStatus({
        id: openProfile.id,
        status,
      }).unwrap();

      // Refresh the appointments list
      await refetch();

      if (status === "COMPLETED") {
        setShowApproveDialog(false);
      } else {
        setShowRejectDialog(false);
      }
      setOpenProfile(null);
    } catch (error) {
      console.error("Failed to update appointment status:", error);
    }
  };

  const handleApprove = () => handleStatusUpdate("COMPLETED");
  const handleReject = () => handleStatusUpdate("MISSED");

  // Get status display text and styles
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "SCHEDULED":
        return {
          text: "Pending",
          bg: "bg-[#FEF7E8]",
          textColor: "text-[#C07F00]",
        };
      case "COMPLETED":
        return {
          text: "Completed",
          bg: "bg-[#E7F8EE]",
          textColor: "text-[#1E9E46]",
        };
      case "MISSED":
        return {
          text: "Missed",
          bg: "bg-[#FEE8E7]",
          textColor: "text-[#D32F2F]",
        };
      case "CANCELLED":
        return {
          text: "Cancelled",
          bg: "bg-[#F5F5F5]",
          textColor: "text-[#757575]",
        };
      default:
        return {
          text: status || "Unknown",
          bg: "bg-gray-100",
          textColor: "text-gray-700",
        };
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border border-[#DBE0E5] bg-white shadow-sm p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="rounded-xl border border-[#DBE0E5] bg-white shadow-sm p-6">
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg md:text-xl font-semibold text-[#343A40]">
                Appointment Activity
              </h2>
              <p className="text-[#5D646B] mt-1">
                Track today's appointments, monitor their status, and manage
                upcoming and completed sessions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              {/* Date Filter Select */}
              <div className="w-full sm:w-[250px] md:w-[220px]">
                <Select
                  value={filters.dateFilter}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, dateFilter: value }))
                  }
                >
                  <SelectTrigger className="w-full cursor-pointer h-10 border border-[#B3B3B3] rounded-xl px-5 py-2.5 bg-[#FCFCFC] text-[#484848] text-sm">
                    <SelectValue placeholder="Select Date Range" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-none">
                    <SelectGroup>
                      <SelectLabel className="px-4 pt-2 text-gray-500 text-sm">
                        Date Range
                      </SelectLabel>
                      <SelectItem
                        className="cursor-pointer hover:bg-gray-100"
                        value="ALL"
                      >
                        All
                      </SelectItem>
                      <SelectItem
                        className="cursor-pointer hover:bg-gray-100"
                        value="TODAY"
                      >
                        Today
                      </SelectItem>
                      <SelectItem
                        className="cursor-pointer hover:bg-gray-100"
                        value="LAST_WEEK"
                      >
                        Last 1 Week
                      </SelectItem>
                      <SelectItem
                        className="cursor-pointer hover:bg-gray-100"
                        value="THIS_MONTH"
                      >
                        This Month
                      </SelectItem>
                      <SelectItem
                        className="cursor-pointer hover:bg-gray-100"
                        value="LAST_MONTH"
                      >
                        Last Month
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Input with Debounce */}
              <div className="w-full sm:w-[250px] relative">
                <input
                  type="text"
                  placeholder="Search appointments..."
                  className="w-full h-10 border border-[#B3B3B3] rounded-xl px-5 py-2.5 bg-[#FCFCFC] text-[#484848] text-sm pr-10"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
                {/* Show loading spinner when fetching search results */}
                {isFetching && filters.search && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  </div>
                )}
                {/* Show clear button when there's text */}
                {searchInput && !isFetching && (
                  <button
                    onClick={() => setSearchInput("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-4 w-full">
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-[800px] w-full text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold text-gray-700">
                        Appointment ID
                      </th>
                      <th className="px-6 py-4 text-left font-semibold text-gray-700">
                        Scheduled Date & Time
                      </th>
                      <th className="px-6 py-4 text-left font-semibold text-gray-700">
                        Animal Name
                      </th>
                      <th className="px-6 py-4 text-left font-semibold text-gray-700">
                        Shelter Name
                      </th>
                      <th className="px-6 py-4 text-left font-semibold text-gray-700">
                        Status
                      </th>
                      <th className="px-6 py-4 text-center font-semibold text-gray-700">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="bg-white divide-y divide-gray-300">
                    {appointments && appointments.length > 0 ? (
                      appointments.map((appointment) => {
                        if (!appointment) return null;

                        const statusInfo = getStatusInfo(appointment.status);
                        return (
                          <tr key={appointment.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                              {truncateId(appointment.id)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                              {appointment.appointmentDate
                                ? formatDate(appointment.appointmentDate)
                                : "N/A"}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                              {getAnimalName(appointment)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                              {getShelterName(appointment)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-3 py-1.5 text-xs font-semibold rounded-xl ${statusInfo.bg} ${statusInfo.textColor}`}
                              >
                                {statusInfo.text}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <button
                                onClick={() => handleView(appointment)}
                                className="whitespace-nowrap text-[#2E6FF3] text-sm font-medium  hover:underline inline-flex items-center gap-2 cursor-pointer"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          {filters.search
                            ? "No appointments found matching your search"
                            : "No appointments found"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination */}
        {appointments && appointments.length > 0 && (
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing{" "}
              <span className="font-semibold">
                {showingFrom} to {showingTo}
              </span>{" "}
              of <span className="font-semibold">{totalEntries} entries</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={filters.page === 1}
                className="px-4 py-2 rounded-lg border bg-gray-50 text-gray-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Prev
              </button>
              <button className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white cursor-pointer">
                {filters.page}
              </button>
              {totalPages > 1 && (
                <>
                  {filters.page < totalPages && (
                    <button
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          page: prev.page + 1,
                        }))
                      }
                      className="px-4 py-2 rounded-lg border text-gray-700 cursor-pointer"
                    >
                      {filters.page + 1}
                    </button>
                  )}
                  {totalPages > 2 && filters.page < totalPages - 1 && (
                    <>
                      {filters.page + 1 < totalPages - 1 && (
                        <button
                          onClick={() =>
                            setFilters((prev) => ({
                              ...prev,
                              page: prev.page + 2,
                            }))
                          }
                          className="px-4 py-2 rounded-lg border text-gray-700 cursor-pointer"
                        >
                          {filters.page + 2}
                        </button>
                      )}
                      {filters.page + 2 < totalPages && (
                        <span className="px-2 text-gray-500">...</span>
                      )}
                    </>
                  )}
                </>
              )}
              <button
                onClick={handleNext}
                disabled={filters.page === totalPages}
                className="px-4 py-2 rounded-lg border bg-gray-50 text-gray-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* VIEW DETAILS MODAL */}
      {openProfile && (
        <div className="fixed inset-0 z-40 bg-gray-400/40 flex items-center justify-center p-4">
          <div className="bg-gray-100 rounded-xl w-full max-w-4xl p-6 md:p-8 relative border border-gray-300 shadow-xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpenProfile(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
              Appointment Details
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Complete information about this appointment
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Appointment ID
                </label>
                <input
                  value={openProfile.id || "N/A"}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Animal Name
                </label>
                <input
                  value={getAnimalName(openProfile)}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Scheduled Date & Time
                </label>
                <input
                  value={
                    openProfile.appointmentDate
                      ? formatDate(openProfile.appointmentDate)
                      : "N/A"
                  }
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Shelter Name
                </label>
                <input
                  value={getShelterName(openProfile)}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Status
                </label>
                <input
                  value={getStatusInfo(openProfile.status).text}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Animal Age
                </label>
                <input
                  value={getAnimalAge(openProfile)}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Animal Weight
                </label>
                <input
                  value={getAnimalWeight(openProfile)}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Gender
                </label>
                <input
                  value={getAnimalGender(openProfile)}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Species
                </label>
                <input
                  value={getAnimalSpecies(openProfile)}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white"
                />
              </div>
              {getSpecialNeeds(openProfile) && (
                <div className="md:col-span-2">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Special Needs
                  </label>
                  <textarea
                    value={getSpecialNeeds(openProfile)}
                    readOnly
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white min-h-[80px]"
                  />
                </div>
              )}
              {getTransportNote(openProfile) && (
                <div className="md:col-span-2">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Transport Notes
                  </label>
                  <textarea
                    value={getTransportNote(openProfile)}
                    readOnly
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white min-h-[80px]"
                  />
                </div>
              )}
            </div>

            {openProfile.status === "SCHEDULED" && (
              <div className="flex flex-col sm:flex-row p-4 md:p-8 gap-3 md:gap-5">
                <button
                  onClick={() => setShowRejectDialog(true)}
                  className="bg-[#DD3A2D] p-2 text-sm px-5 text-white rounded-xl hover:bg-[#C32D21] transition-colors w-full sm:w-auto"
                >
                  Mark as Missed
                </button>
                <button
                  onClick={() => setShowApproveDialog(true)}
                  className="bg-[#189E4A] p-2 text-sm px-5 text-white rounded-xl hover:bg-[#148A3F] transition-colors w-full sm:w-auto"
                >
                  Mark as Completed
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* APPROVE DIALOG */}
      {showApproveDialog && openProfile && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 relative shadow-2xl">
            <button
              onClick={() => setShowApproveDialog(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
              Confirm Appointment Completion
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Are you sure you want to mark this appointment as completed?
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Appointment ID
                </label>
                <input
                  value={truncateId(openProfile.id)}
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Animal Name
                </label>
                <input
                  value={getAnimalName(openProfile)}
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Scheduled Date & Time
                </label>
                <input
                  value={
                    openProfile.appointmentDate
                      ? formatDate(openProfile.appointmentDate)
                      : "N/A"
                  }
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  New Status
                </label>
                <input
                  value="COMPLETED"
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-[#E7F8EE] text-[#1E9E46] text-sm font-medium"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={() => setShowApproveDialog(false)}
                className="w-full sm:w-auto px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#189E4A] text-white rounded-lg hover:bg-[#148A3F] transition-colors text-sm font-medium"
              >
                Confirm Completion
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REJECT DIALOG */}
      {showRejectDialog && openProfile && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 relative shadow-2xl">
            <button
              onClick={() => setShowRejectDialog(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
              Confirm Appointment as Missed
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Are you sure you want to mark this appointment as missed?
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Appointment ID
                </label>
                <input
                  value={truncateId(openProfile.id)}
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Animal Name
                </label>
                <input
                  value={getAnimalName(openProfile)}
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Scheduled Date & Time
                </label>
                <input
                  value={
                    openProfile.appointmentDate
                      ? formatDate(openProfile.appointmentDate)
                      : "N/A"
                  }
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  New Status
                </label>
                <input
                  value="MISSED"
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-[#FEE8E7] text-[#D32F2F] text-sm font-medium"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={() => setShowRejectDialog(false)}
                className="w-full sm:w-auto px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#DD3A2D] text-white rounded-lg hover:bg-[#C32D21] transition-colors text-sm font-medium"
              >
                Confirm as Missed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppoinmentTable;
