import {
  useCreateOnboardingLinkMutation,
  useGetDriverPaymentStatsQuery,
  useGetDriverTransactionQuery,
  useGetDriverTransactionsQuery,
  useGetLoginLinkMutation,
  useGetPayoutStatusQuery,
} from "@/redux/features/driverPayment/driverPaymentApi";
import { OnboardingStatus } from "@/redux/types/driverPayment.type";
import {
  AlertTriangle,
  ChevronRight,
  Clock,
  DollarSign,
  ExternalLink,
  History,
  X,
  MapPin,
  Activity,
  Award,
  Calendar,
  CreditCard,
  ArrowRight,
  TrendingUp,
  Info,
  Truck,
  ChevronLeft,
  Eye,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const TransactionDetailModal = ({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) => {
  const { data: transaction, isLoading } = useGetDriverTransactionQuery(id);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "TRANSFERRED":
      case "CHARGED":
        return "bg-green-100 text-green-700 border-green-200";
      case "PENDING":
      case "PROCESSING":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "FAILED":
      case "REFUNDED":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#CED4DA] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <CreditCard className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Ride Details</h2>
              <p className="text-xs text-gray-500 font-mono">
                TRX: {id.substring(0, 12)}
              </p>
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
            <p className="text-gray-500">Fetching transaction data...</p>
          </div>
        ) : !transaction ? (
          <div className="py-24 text-center">
            <Info className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              Transaction details not found.
            </p>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-green-50/50 border border-green-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-1">
                  Your Earnings
                </p>
                <p className="text-2xl font-bold text-green-900">
                  {formatCurrency(transaction.driverPayout)}
                </p>
              </div>
              <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                  Total Trip Fare
                </p>
                <p className="text-2xl font-bold text-blue-900">
                  {formatCurrency(transaction.amount)}
                </p>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-50 rounded-xl border border-[#CED4DA] text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Status:</span>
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
                <span className="text-gray-500">Date:</span>
                <span className="text-gray-900 font-medium">
                  {new Date(transaction.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Details Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Route Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600" />
                  Route Info
                </h3>
                <div className="space-y-4 bg-white border border-[#CED4DA] rounded-xl p-5 ">
                  <div className="flex items-start gap-3">
                    <Truck className="w-4 h-4 text-orange-500 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">
                        Animal Name
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {transaction.animalName || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-red-500 mt-1" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">Pickup</p>
                      <p className="text-sm font-medium text-gray-800 leading-tight">
                        {transaction.pickupLocation}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pl-1">
                    <div className="w-0.5 h-4 bg-gray-200 my-1 ml-1.5"></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-green-500 mt-1" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-0.5">Drop-off</p>
                      <p className="text-sm font-medium text-gray-800 leading-tight">
                        {transaction.dropOffLocation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Earnings Breakdown */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  Earnings Breakdown
                </h3>
                <div className="bg-white border border-[#CED4DA] rounded-xl p-5  space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">
                      Distance Cost ({transaction.distanceMiles} mi)
                    </span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(transaction.distanceCost)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">
                      Duration Cost ({transaction.durationMinutes} min)
                    </span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(transaction.timeCost)}
                    </span>
                  </div>
                  {transaction.complexityFee > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Complexity Fee</span>
                      <span className="font-medium text-gray-900">
                        {formatCurrency(transaction.complexityFee)}
                      </span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-gray-50">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-500">Service Fee</span>
                      <span className="text-sm font-medium text-red-500">
                        -{formatCurrency(transaction.platformFee)}
                      </span>
                    </div>
                  </div>
                  <div className="pt-3 border-t flex justify-between items-center">
                    <span className="text-sm font-bold text-gray-900 uppercase">
                      Total Earnings
                    </span>
                    <span className="text-xl font-bold text-green-600">
                      {formatCurrency(transaction.driverPayout)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Shelter/Customer details */}
            <div className="pt-4 border-t border-gray-50">
              <div className="flex items-center gap-4 p-4 bg-gray-50/50 rounded-2xl border border-[#CED4DA]">
                <div className="p-3 bg-white rounded-xl ">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    Requested By
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {transaction.shelterName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Payment = () => {
  const { data: statusData, isLoading: isStatusLoading } =
    useGetPayoutStatusQuery();
  const { data: statsData, isLoading: isStatsLoading } =
    useGetDriverPaymentStatsQuery();

  // Pagination state
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  const { data: transactionsData, isLoading: isTransactionsLoading } =
    useGetDriverTransactionsQuery({
      page,
      limit: rowsPerPage,
    });

  const [createOnboardingLink, { isLoading: isCreatingLink }] =
    useCreateOnboardingLinkMutation();
  const [getLoginLink, { isLoading: isGettingLoginLink }] =
    useGetLoginLinkMutation();

  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const payoutStatus = statusData?.data;
  const stats = statsData?.data;
  const transactions = transactionsData?.data || [];
  const meta = transactionsData?.meta;

  const handleConnectStripe = async () => {
    try {
      const result = await createOnboardingLink({
        refreshUrl: `${
          import.meta.env.VITE_BASE_URL
        }/driver-dashboard/payment/connect-error`,
        returnUrl: `${
          import.meta.env.VITE_BASE_URL
        }/driver-dashboard/payment/connect-success`,
      }).unwrap();

      if (result.data?.url) {
        window.location.href = result.data.url;
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to start onboarding process");
    }
  };

  const handleOpenDashboard = async () => {
    try {
      const result = await getLoginLink().unwrap();
      if (result.data?.url) {
        window.open(result.data.url, "_blank");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to get dashboard link");
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  if (isStatusLoading || isStatsLoading) {
    return (
      <div className="h-full flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          <p className="text-gray-500 font-medium">
            Loading payment dashboard...
          </p>
        </div>
      </div>
    );
  }

  const monthlyData = stats?.monthlyBreakdown || [];

  return (
    <div className="p-4 md:p-6 space-y-8 bg-white min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Earnings & Finance
          </h1>
          <p className="text-gray-500 text-sm">
            Manage your Stripe payouts and track your trip performance
          </p>
        </div>
      </div>

      {/* Payout Status Card */}
      <div className="bg-white rounded-2xl  border border-[#CED4DA] overflow-hidden transition-all hover:shadow-md">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Payout Account
                </h3>
                <p className="text-sm text-gray-500 mb-3 max-w-md">
                  {payoutStatus?.onboardingStatus === OnboardingStatus.COMPLETE
                    ? "Verified account. Your payouts are being processed through our secure Stripe integration."
                    : "Connect your bank account via Stripe to securely receive payouts for all completed rides."}
                </p>
                {payoutStatus?.onboardingStatus ===
                  OnboardingStatus.COMPLETE && (
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
                        payoutStatus.payoutEnabled
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-yellow-50 text-yellow-700 border-yellow-200"
                      }`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full mr-2 ${
                          payoutStatus.payoutEnabled
                            ? "bg-green-500"
                            : "bg-yellow-500 animate-pulse"
                        }`}
                      />
                      {payoutStatus.payoutEnabled
                        ? "Payouts Enabled"
                        : "Verification Pending"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="w-full sm:w-auto">
              {payoutStatus?.onboardingStatus === OnboardingStatus.COMPLETE ? (
                <button
                  onClick={handleOpenDashboard}
                  disabled={isGettingLoginLink}
                  className="w-full flex items-center justify-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold transition-all hover:bg-gray-800 disabled:opacity-50 shadow-lg shadow-gray-200 text-sm"
                >
                  {isGettingLoginLink ? "Opening..." : "Stripe Dashboard"}
                  <ExternalLink className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleConnectStripe}
                  disabled={isCreatingLink}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold transition-all hover:bg-blue-700 disabled:opacity-50 shadow-lg shadow-blue-100 text-sm"
                >
                  {isCreatingLink ? "Connecting..." : "Connect Stripe Account"}
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {!payoutStatus?.payoutEnabled &&
            payoutStatus?.onboardingStatus === OnboardingStatus.COMPLETE && (
              <div className="mt-6 p-4 bg-yellow-50 text-yellow-800 text-sm rounded-xl border border-yellow-100 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                <div>
                  <p className="font-bold mb-1 border-b border-yellow-200 pb-1">
                    Account Restricted
                  </p>
                  <p className="text-yellow-700">
                    Stripe requires additional information to enable payouts.
                    Please visit your Stripe dashboard to complete the
                    verification process.
                  </p>
                </div>
              </div>
            )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl  border border-[#CED4DA] transition-all hover:shadow-md">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-50 rounded-xl">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900">
            {formatCurrency(stats?.lifetimeEarnings || 0)}
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
            Lifetime Earnings
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl  border border-[#CED4DA] transition-all hover:shadow-md">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900">
            {stats?.completedRides || 0}
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
            Completed Rides
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl  border border-[#CED4DA] transition-all hover:shadow-md">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-50 rounded-xl">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900">
            {stats?.totalMiles?.toFixed(1) || "0.0"}
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
            Total Miles Traveled
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl  border border-[#CED4DA] transition-all hover:shadow-md">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-orange-50 rounded-xl">
              <History className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900">
            {stats?.totalRides || 0}
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
            Total Trip Requests
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-[#CED4DA] ">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              Monthly Performance
            </h3>
            <p className="text-sm text-gray-500">
              Earnings trend over the last 6 months
            </p>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="colorEarnings"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#2E6FF3" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#2E6FF3" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f3f4f6"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    borderRadius: "16px",
                    border: "1px solid #f3f4f6",
                    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                  }}
                  formatter={(value: number) => [
                    formatCurrency(value),
                    "Earnings",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="earnings"
                  stroke="#2E6FF3"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorEarnings)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#CED4DA] ">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              Ride Volume
            </h3>
            <p className="text-sm text-gray-500">Number of trips per month</p>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f3f4f6"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                />
                <Tooltip
                  cursor={{ fill: "#f9fafb" }}
                  contentStyle={{
                    backgroundColor: "#fff",
                    borderRadius: "16px",
                    border: "1px solid #f3f4f6",
                  }}
                />
                <Bar
                  dataKey="count"
                  name="Rides"
                  fill="#8b5cf6"
                  radius={[6, 6, 0, 0]}
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-2xl  border border-[#CED4DA] overflow-hidden shadow-gray-100 shadow-xl">
        <div className="px-6 py-5 border-b border-gray-50 flex justify-between items-center bg-white">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Recent Transactions
            </h3>
            <p className="text-xs text-gray-400 uppercase tracking-widest mt-0.5">
              Payment History
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-[11px] text-gray-400 uppercase bg-gray-50/50 font-bold tracking-widest">
              <tr>
                <th className="px-6 py-4">Transaction Date</th>
                <th className="px-6 py-4">Route Details</th>
                <th className="px-6 py-4">Earnings</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isTransactionsLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      <span className="text-gray-400">Loading history...</span>
                    </div>
                  </td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <Info className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-400 font-medium">
                      No transactions found in your history
                    </p>
                  </td>
                </tr>
              ) : (
                transactions.map((trx) => (
                  <tr
                    key={trx.id}
                    className="hover:bg-blue-50/30 transition-colors group"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-blue-600 transition-all border border-transparent group-hover:border-blue-100">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">
                            {new Date(trx.createdAt).toLocaleDateString(
                              undefined,
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </div>
                          <div className="text-[10px] text-gray-400 font-medium">
                            {new Date(trx.createdAt).toLocaleTimeString(
                              undefined,
                              { hour: "2-digit", minute: "2-digit" }
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800 line-clamp-1 max-w-[200px]">
                        {trx.pickupLocation}
                      </div>
                      <div className="text-xs text-gray-400 flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" /> {trx.dropOffLocation}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-extrabold text-[#2E6FF3]">
                        {formatCurrency(trx.driverPayout)}
                      </div>
                      <div className="text-[10px] text-gray-400 tracking-tight">
                        Trip Value: {formatCurrency(trx.amount)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase border
                          ${
                            trx.status === "TRANSFERRED"
                              ? "bg-green-50 text-green-700 border-green-100"
                              : trx.status === "PENDING"
                              ? "bg-yellow-50 text-yellow-700 border-yellow-100"
                              : "bg-gray-50 text-gray-500 border-[#CED4DA]"
                          }`}
                      >
                        {trx.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedTransactionId(trx.id)}
                        className="p-2.5 bg-white border border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-xl transition-all "
                        title="View Full Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {meta && meta.totalPage > 1 && (
          <div className="px-6 py-6 border-t border-gray-50 flex justify-between items-center bg-gray-50/30">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-white disabled:opacity-30 disabled:hover:bg-gray-50 text-sm font-bold text-gray-600 transition-all flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: meta.totalPage }, (_, i) => i + 1).map(
                (p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                      page === p
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                        : "bg-white text-gray-400 hover:text-blue-600 border border-[#CED4DA]"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            </div>
            <button
              disabled={page === meta.totalPage}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-white disabled:opacity-30 disabled:hover:bg-gray-50 text-sm font-bold text-gray-600 transition-all flex items-center gap-2"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Transaction Details Modal */}
      {selectedTransactionId && (
        <TransactionDetailModal
          id={selectedTransactionId}
          onClose={() => setSelectedTransactionId(null)}
        />
      )}
    </div>
  );
};

export default Payment;
