import React, { useState } from "react";
import {
  ChevronDown,
  X,
  Eye,
  Pause,
  Calendar,
  MapPin,
  User,
  Building,
  Info,
  CreditCard,
  Activity,
  PawPrint,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import {
  DetailedTransaction,
  TransactionStatus,
} from "@/redux/types/adminPayment.type";
import {
  useGetTransactionsQuery,
  useToggleHoldTransactionMutation,
  useGetTransactionForPaymentQuery,
} from "@/redux/features/adminPayment/adminPaymentApi";
import { toast } from "sonner";

// Helper to format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

// Helper for status badge colors
const getStatusColor = (status: TransactionStatus) => {
  switch (status) {
    case TransactionStatus.TRANSFERRED:
    case TransactionStatus.CHARGED:
      return "bg-green-100 text-green-700 border-green-200";
    case TransactionStatus.PENDING:
    case TransactionStatus.PROCESSING:
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case TransactionStatus.FAILED:
    case TransactionStatus.REFUNDED:
      return "bg-red-100 text-red-700 border-red-200";
    case TransactionStatus.HOLD:
      return "bg-orange-100 text-orange-700 border-orange-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

const TransactionDetailModal = ({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) => {
  const { data: transaction, isLoading } = useGetTransactionForPaymentQuery(id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <CreditCard className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Transaction Details
              </h2>
              <p className="text-xs text-gray-500 font-mono">ID: {id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            <p className="text-gray-500 animate-pulse">
              Fetching transaction data...
            </p>
          </div>
        ) : !transaction ? (
          <div className="py-24 text-center">
            <Info className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              Transaction not found or has been removed.
            </p>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                  Total Cost
                </p>
                <p className="text-2xl font-bold text-blue-900">
                  {formatCurrency(transaction.totalCost)}
                </p>
              </div>
              <div className="bg-green-50/50 border border-green-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-1">
                  Driver Payout
                </p>
                <p className="text-2xl font-bold text-green-900">
                  {formatCurrency(transaction.driverPayout)}
                </p>
              </div>
              <div className="bg-purple-50/50 border border-purple-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-purple-600 uppercase tracking-wider mb-1">
                  Platform Fee
                </p>
                <p className="text-2xl font-bold text-purple-900">
                  {formatCurrency(transaction.platformFee)}
                </p>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Current Status:</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(
                    transaction.status
                  )}`}
                >
                  {transaction.status}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-500">Created:</span>
                <span className="text-gray-900 font-medium">
                  {new Date(transaction.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Details Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Transport Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600" />
                  Transport Information
                </h3>
                <div className="space-y-4 bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <PawPrint className="w-4 h-4 text-orange-500 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">
                        Relocated Animal
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {transaction.animalName || "Unknown"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-red-500 mt-1" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">
                        Pickup Location
                      </p>
                      <p className="text-sm font-medium text-gray-800 leading-tight">
                        {transaction.pickupLocation}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-4 flex flex-col items-center">
                      <div className="w-0.5 h-4 bg-gray-200 my-1"></div>
                      <ArrowRight className="w-4 h-4 text-green-600 rotate-90" />
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-green-500 mt-1" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">
                        Drop-off Location
                      </p>
                      <p className="text-sm font-medium text-gray-800 leading-tight">
                        {transaction.dropOffLocation}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 pt-2 gap-4 border-t border-gray-50 mt-2">
                    <div>
                      <p className="text-xs text-gray-500">Distance</p>
                      <p className="text-sm font-bold text-gray-900">
                        {transaction.distanceMiles} miles
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Duration</p>
                      <p className="text-sm font-bold text-gray-900">
                        {transaction.durationMinutes} mins
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Involved Parties & Earnings Analysis */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-600" />
                    Parties Involved
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-gray-50/80 rounded-xl border border-gray-100">
                      <div className="flex items-center gap-2 mb-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                        <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                          Driver
                        </span>
                      </div>
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {transaction.driverName}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50/80 rounded-xl border border-gray-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Building className="w-3.5 h-3.5 text-purple-500" />
                        <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                          Shelter
                        </span>
                      </div>
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {transaction.shelterName}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    Cost Analysis
                  </h3>
                  <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">
                        Distance Cost ({transaction.ratePerMile}/mi)
                      </span>
                      <span className="font-medium text-gray-900">
                        {formatCurrency(transaction.distanceCost)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">
                        Time Cost ({transaction.ratePerMinute}/min)
                      </span>
                      <span className="font-medium text-gray-900">
                        {formatCurrency(transaction.timeCost)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">
                        Complexity Multiplier/Fee
                      </span>
                      <span className="font-medium text-gray-900">
                        {formatCurrency(transaction.complexityFee)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-dashed flex justify-between items-center text-base">
                      <span className="font-bold text-gray-900">
                        Total Charged
                      </span>
                      <span className="font-extrabold text-[#2E6FF3]">
                        {formatCurrency(transaction.totalCost)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-red-600 bg-red-50/50 p-2 rounded-lg">
                      <span className="flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5" /> Platform Service Fee
                      </span>
                      <span className="font-bold">
                        -{formatCurrency(transaction.platformFee)}
                      </span>
                    </div>
                    <div className="pt-2 border-t flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-900 uppercase">
                        Payout Amount
                      </span>
                      <span className="text-lg font-bold text-green-600">
                        {formatCurrency(transaction.driverPayout)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const PaymentManagement: React.FC = () => {
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);
  const [openHoldPayment, setOpenHoldPayment] =
    useState<DetailedTransaction | null>(null);
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | "All">(
    "All"
  );
  const [filterOpen, setFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const { data: transactionsData, isLoading } = useGetTransactionsQuery({
    page: currentPage,
    limit: rowsPerPage,
    status: statusFilter === "All" ? undefined : statusFilter,
  });

  const [toggleHold] = useToggleHoldTransactionMutation();

  const handleView = (id: string) => {
    setSelectedTransactionId(id);
  };

  const handleHoldPayment = (transaction: DetailedTransaction) => {
    setOpenHoldPayment(transaction);
  };

  const confirmHoldPayment = async () => {
    if (!openHoldPayment) return;
    try {
      await toggleHold(openHoldPayment.id).unwrap();
      toast.success("Transaction status updated");
      setOpenHoldPayment(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to update transaction status");
    }
  };

  const totalPages = transactionsData?.meta?.totalPage || 1;
  const transactions = transactionsData?.data || [];
  const totalEntries = transactionsData?.meta?.total || 0;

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
    <div className="h-full bg-gray-50 pb-10">
      <div className="mx-3 sm:mx-4 md:mx-6 pt-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Payment History
            </h1>
            <p className="text-sm text-gray-500">
              View and manage all platform transactions
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#DBE0E5] bg-white shadow-sm p-3 sm:p-4 md:p-6">
          <header className="mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Recent Transactions
                </h2>
              </div>

              <div className="relative flex-1 sm:flex-initial">
                <button
                  onClick={() => setFilterOpen(!filterOpen)}
                  className="w-full sm:w-auto cursor-pointer flex items-center justify-between gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <span className="text-sm text-gray-700">
                    {statusFilter === "All" ? "Filter by Status" : statusFilter}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform ${
                      filterOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {filterOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1">
                    <button
                      onClick={() => {
                        setStatusFilter("All");
                        setFilterOpen(false);
                        setCurrentPage(1);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                    >
                      All Status
                    </button>
                    {Object.values(TransactionStatus).map((status) => (
                      <button
                        key={status}
                        onClick={() => {
                          setStatusFilter(status);
                          setFilterOpen(false);
                          setCurrentPage(1);
                        }}
                        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </header>

          <div className="border border-[#E4E4E4] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-[800px] w-full text-sm">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left font-medium text-gray-700">
                      Transaction ID
                    </th>
                    <th className="px-6 py-4 text-left font-medium text-gray-700">
                      Driver Name
                    </th>
                    <th className="px-6 py-4 text-left font-medium text-gray-700">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left font-medium text-gray-700">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left font-medium text-gray-700">
                      Status
                    </th>
                    <th className="px-6 py-4 text-start font-medium text-gray-700">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {isLoading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-10 text-center text-gray-500"
                      >
                        <div className="flex justify-center flex-col items-center gap-2">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                          <span>Loading transactions...</span>
                        </div>
                      </td>
                    </tr>
                  ) : transactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-10 text-center text-gray-500"
                      >
                        No transactions found
                      </td>
                    </tr>
                  ) : (
                    transactions.map((trx) => (
                      <tr key={trx.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold">
                          {trx.id.substring(0, 8)}...
                        </td>
                        <td className="px-6 py-4">{trx.driverName}</td>
                        <td className="px-6 py-4 text-[#2E6FF3] font-medium">
                          {formatCurrency(trx.amount)}
                        </td>
                        <td className="px-6 py-4">
                          {new Date(trx.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                              trx.status
                            )}`}
                          >
                            {trx.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleView(trx.id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs font-medium"
                            >
                              <Eye className="w-3 h-3" />
                              View
                            </button>
                            {(trx.status === TransactionStatus.PENDING ||
                              trx.status === TransactionStatus.HOLD) && (
                              <button
                                onClick={() => handleHoldPayment(trx)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-white ${
                                  trx.status === "HOLD"
                                    ? "bg-green-500 hover:bg-green-600"
                                    : "bg-red-500 hover:bg-red-600"
                                }`}
                              >
                                <Pause className="w-3 h-3" />
                                {trx.status === "HOLD" ? "Unhold" : "Hold"}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-between items-center mt-4 px-2 text-sm">
            <p className="text-gray-500">
              Showing {(currentPage - 1) * rowsPerPage + 1} to{" "}
              {Math.min(currentPage * rowsPerPage, totalEntries)} of{" "}
              {totalEntries} entries
            </p>
            <div className="flex gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-50 bg-white cursor-pointer"
              >
                Prev
              </button>
              {generatePageNumbers().map((page, idx) =>
                page === "..." ? (
                  <span key={idx} className="px-3 py-1 text-gray-400">
                    ...
                  </span>
                ) : (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(Number(page))}
                    className={`px-3 py-1 border rounded cursor-pointer ${
                      currentPage === page
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-50 bg-white cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedTransactionId && (
        <TransactionDetailModal
          id={selectedTransactionId}
          onClose={() => setSelectedTransactionId(null)}
        />
      )}

      {openHoldPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-xl">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {openHoldPayment.status === "HOLD"
                ? "Release Payment?"
                : "Hold Payment?"}
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to{" "}
              {openHoldPayment.status === "HOLD"
                ? "release the hold on"
                : "put a hold on"}{" "}
              transaction{" "}
              <span className="font-mono font-medium">
                {openHoldPayment.id.substring(0, 8)}
              </span>
              ?
              {openHoldPayment.status !== "HOLD" &&
                " This will prevent the driver from receiving payout for this transaction."}
            </p>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setOpenHoldPayment(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmHoldPayment}
                className={`px-4 py-2 text-white rounded-lg font-medium ${
                  openHoldPayment.status === "HOLD"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {openHoldPayment.status === "HOLD"
                  ? "Release Hold"
                  : "Confirm Hold"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentManagement;
