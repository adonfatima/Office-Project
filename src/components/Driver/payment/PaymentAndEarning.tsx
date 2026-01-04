import React, { useState } from "react";
import { X } from "lucide-react";
import TripDetailsPage from "@/components/ShelterDashboard/Transport/TripDetailsPage";
import DriverPaymentCard from "@/components/Driver/dashboard/DriverPaymentCard";
import PaymentAccount from "./PaymentAccount";
import Payouthistory from "./Payouthistory";
// import img from "@/assets/target-03.png";
// import TripFilter from "@/components/AdminDashboard/Dashboard/TripFilter";
// import TripFilterHistory from "../Dashboard/TripFilterHistory";

interface Booking {
  id: string;
  patientName: string;
  clinicName: string;
  type: string;
  status:
    | "Pending"
    | "Confirmed"
    | "Cancelled"
    | "In Transit"
    | "Completed"
    | "Accepted";
  dateTime: string;
  payment: "Pending" | "Confirmed" | "Cancelled";
  note: "Hight" | "Medium" | "Low";
}

const PaymentAndEarning: React.FC = () => {
  const [sort, setSort] = useState("Priority");
  const [openProfile, setOpenProfile] = useState<Booking | null>(null);
  const [filterType] = useState<string>("all");

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const bookings: Booking[] = [
    {
      id: "Tr-001",
      patientName: "25/10/2025 - 10:20 AM",
      clinicName: "Max (Golden Retriever)",
      type: "Valley Animal Hospital",
      note: "Hight",
      status: "In Transit",
      dateTime: "Hybrid",
      payment: "Pending",
    },
    {
      id: "Tr-002",
      patientName: "25/10/2025 - 10:20 AM",
      clinicName: "Max (Golden Retriever)",
      type: "Valley Animal Hospital",
      note: "Hight",
      status: "Accepted",
      dateTime: "Hybrid",
      payment: "Confirmed",
    },
    {
      id: "Tr-003",
      patientName: "25/10/2025 - 10:20 AM",
      clinicName: "Max (Golden Retriever)",
      type: "Valley Animal Hospital",
      note: "Low",
      status: "Completed",
      dateTime: "Hybrid",
      payment: "Confirmed",
    },
    {
      id: "Tr-004",
      patientName: "25/10/2025 - 10:20 AM",
      clinicName: "Max (Golden Retriever)",
      type: "Valley Animal Hospital",
      note: "Low",
      status: "Completed",
      dateTime: "Hybrid",
      payment: "Confirmed",
    },
    {
      id: "Tr-005",
      patientName: "25/10/2025 - 10:20 AM",
      clinicName: "Max (Golden Retriever)",
      type: "Valley Animal Hospital",
      note: "Medium",
      status: "Cancelled",
      dateTime: "Hybrid",
      payment: "Confirmed",
    },
    {
      id: "Tr-006",
      patientName: "25/10/2025 - 11:30 AM",
      clinicName: "Rocky (Bulldog)",
      type: "CVC Hospital",
      note: "Low",
      status: "Pending",
      dateTime: "Hybrid",
      payment: "Pending",
    },
    {
      id: "Tr-007",
      patientName: "25/10/2025 - 12:00 PM",
      clinicName: "Bella (Persian)",
      type: "City Clinic",
      note: "Hight",
      status: "Completed",
      dateTime: "Hybrid",
      payment: "Confirmed",
    },
    {
      id: "Tr-008",
      patientName: "25/10/2025 - 12:30 PM",
      clinicName: "Fluffy (Persian)",
      type: "City Clinic",
      note: "Medium",
      status: "In Transit",
      dateTime: "Hybrid",
      payment: "Pending",
    },
    {
      id: "Tr-009",
      patientName: "25/10/2025 - 1:00 PM",
      clinicName: "Rachel (Golden Retriever)",
      type: "Valley Animal Hospital",
      note: "Low",
      status: "Accepted",
      dateTime: "Hybrid",
      payment: "Confirmed",
    },
  ];

  const filteredBookings =
    filterType === "all"
      ? bookings
      : bookings.filter(
          (booking) =>
            booking.dateTime.toLowerCase() === filterType.toLowerCase()
        );

  const totalPages = Math.ceil(filteredBookings.length / rowsPerPage);
  const paginatedBookings = filteredBookings.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleView = (patient: Booking) => {
    setOpenProfile(patient);
  };

  const generatePageNumbers = () => {
    const pages = [];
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

  return (
    <div className="h-full bg-gray-50">
      <div className="mb-5">
        <Payouthistory></Payouthistory>
        <DriverPaymentCard></DriverPaymentCard>
        <PaymentAccount></PaymentAccount>
      </div>

      <div className="rounded-xl border border-[#DBE0E5] bg-white shadow-sm p-3 sm:p-4 md:p-6">
        <header className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 whitespace-normal">
                Payout History
              </h1>
              <p className="text-[#5D646B] text-sm mt-1 whitespace-normal">
                View and manage your payment transactions
              </p>
            </div>
            <div className="flex items-center gap-2 border border-gray-300 bg-white rounded-lg px-2 py-1 cursor-pointer hover:bg-gray-50 transition">
              {/* <Filter size={16} className="text-gray-600" /> */}
              {/* <img src={img1} alt="" /> */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="outline-none bg-transparent text-sm text-gray-700 cursor-pointer"
              >
                <option className="whitespace-normal">sorted by status</option>
                <option>In Transit</option>
                <option>Accepted</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            </div>
          </div>
        </header>

        <div className="p-5 border border-[#E4E4E4] rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
            <div className="xl:col-span-4 w-full">
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-[800px] w-full text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-normal">
                        Trip ID
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-normal">
                        Animal Name
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-normal">
                        Pick-Up Location
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-normal">
                        Drop-off Location
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-normal">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-700 whitespace-normal">
                        Priority
                      </th>
                      <th className="px-6 py-4 text-center font-medium text-gray-700 whitespace-normal">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100 whitespace-normal">
                    {paginatedBookings.map((booking, index) => (
                      <tr
                        key={booking.id + index}
                        className="hover:bg-gray-50 whitespace-normal"
                      >
                        <td className="px-6 py-4 font-semibold whitespace-normal">
                          {booking.id}
                        </td>
                        <td className="px-6 py-4 whitespace-normal">
                          {booking.patientName}
                        </td>
                        <td className="px-6 py-4 whitespace-normal">
                          {booking.clinicName}
                        </td>
                        <td className="px-6 py-4 whitespace-normal">
                          {booking.type}
                        </td>
                        <td className="px-6 py-4 whitespace-normal">
                          <span
                            className={`px-3 py-1 text-xs font-medium rounded-full whitespace-normal ${
                              booking.status === "Completed"
                                ? "bg-green-100 text-green-700 whitespace-normal"
                                : booking.status === "In Transit"
                                ? "bg-yellow-100 text-yellow-700 whitespace-normal"
                                : booking.status === "Cancelled"
                                ? "bg-red-100 text-red-700 whitespace-normal"
                                : booking.status === "Accepted"
                                ? "bg-blue-100 text-blue-700 whitespace-normal"
                                : "bg-gray-100 text-gray-700 whitespace-normal"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 text-xs font-medium rounded-sm ${
                              booking.note === "Hight"
                                ? "bg-[#DD3A2D] text-white"
                                : booking.note === "Medium"
                                ? "bg-[#F39C12] text-white"
                                : booking.status === "Accepted"
                                ? "bg-blue-100 text-white"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {booking.note}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center whitespace-normal">
                          <div className="inline-flex items-center gap-2 whitespace-normal">
                            <button
                              onClick={() => handleView(booking)}
                              className="p-1.5 hover:bg-gray-100 rounded-md text-[#2E6FF3] underline whitespace-normal"
                            >
                              {/* <Eye className="w-4 h-4 text-blue-600" /> */}{" "}
                              View Details
                            </button>
                            {/* <button onClick={() => setOpenTrackDialog(true)} className="p-1.5 hover:bg-gray-100 rounded-md">
                              <img src={img} alt="" />
                            </button> */}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {openProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 whitespace-normal">
          <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative whitespace-normal">
            <button
              onClick={() => setOpenProfile(null)}
              className="absolute cursor-pointer top-4 right-4 whitespace-normal"
            >
              <X className="w-5 h-5" />
            </button>
            <TripDetailsPage transportId={""} />
          </div>
        </div>
      )}
      <div className="flex justify-between items-center mt-4 px-2 text-sm whitespace-normal ">
        <p>
          Showing {(currentPage - 1) * rowsPerPage + 1} to{" "}
          {Math.min(currentPage * rowsPerPage, filteredBookings.length)} of{" "}
          {filteredBookings.length} entries
        </p>
        <div className="flex gap-1">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50 whitespace-normal"
          >
            Prev
          </button>
          {generatePageNumbers().map((page, idx) =>
            page === "..." ? (
              <span key={idx} className="px-3 py-1 whitespace-normal">
                ...
              </span>
            ) : (
              <button
                key={idx}
                onClick={() => setCurrentPage(Number(page))}
                className={`px-3 py-1 border rounded ${
                  currentPage === page
                    ? "bg-blue-600 text-white whitespace-normal"
                    : ""
                }`}
              >
                {page}
              </button>
            )
          )}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-3 py-1 whitespace-normal border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentAndEarning;
