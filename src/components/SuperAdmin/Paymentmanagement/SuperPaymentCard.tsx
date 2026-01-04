import Patients from "@/assets/aaa.png";
import Doctors from "@/assets/blue.png";
import { useGetPaymentStatsQuery } from "@/redux/features/adminPayment/adminPaymentApi";
import {
  Activity,
  Map as MapIcon,
  Truck,
  DollarSign
} from "lucide-react";

// Helper to format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

const PaymentCard = () => {
  const { data: statsData, isLoading } = useGetPaymentStatsQuery();
  const stats = statsData?.data;

  const statusData = [
    {
      title: "Gross Revenue",
      amount: isLoading ? "Loading..." : formatCurrency(stats?.totalRevenue || 0),
      unit: "Total volume processed",
      icon: Patients,
      isImage: true,
      color: "blue"
    },
    {
      title: "Platform Fees",
      amount: isLoading ? "Loading..." : formatCurrency(stats?.totalPlatformFees || 0),
      unit: "Net engine earnings",
      icon: DollarSign,
      isImage: false,
      color: "green"
    },
    {
      title: "Driver Payouts",
      amount: isLoading ? "Loading..." : formatCurrency(stats?.totalDriverPayouts || 0),
      unit: "Total amount transferred",
      icon: Doctors,
      isImage: true,
      color: "purple"
    },
    {
      title: "Total Transports",
      amount: isLoading ? "Loading..." : (stats?.totalRides || 0).toString(),
      unit: `${stats?.completedTransactions || 0} successfully completed`,
      icon: Truck,
      isImage: false,
      color: "orange"
    },
    {
      title: "Total Distance",
      amount: isLoading ? "Loading..." : `${(stats?.totalMiles || 0).toFixed(1)}`,
      unit: "Miles traveled in total",
      icon: MapIcon,
      isImage: false,
      color: "blue"
    },
    {
      title: "Active Requests",
      amount: isLoading ? "Loading..." : (stats?.activeRides || 0).toString(),
      unit: "Currently in progress",
      icon: Activity,
      isImage: false,
      color: "red"
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-8">
      {statusData.map((single) => (
        <div
          key={single.title}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[160px]"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                {single.title}
              </p>
              <h2 className="text-2xl font-bold text-gray-900">
                {single.amount}
              </h2>
            </div>
            <div className={`p-3 rounded-2xl ${single.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                single.color === 'green' ? 'bg-green-50 text-green-600' :
                  single.color === 'purple' ? 'bg-purple-50 text-purple-600' :
                    single.color === 'orange' ? 'bg-orange-50 text-orange-600' :
                      'bg-red-50 text-red-600'
              }`}>
              {single.isImage ? (
                <img src={single.icon as string} alt="" className="w-5 h-5 object-contain" />
              ) : (
                <single.icon className="w-5 h-5" />
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2">
            <span className="text-xs text-gray-400 font-medium">
              {single.unit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PaymentCard;
