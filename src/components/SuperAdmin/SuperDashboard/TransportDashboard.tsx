import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useGetAdminTransportDashboardQuery } from "@/redux/features/AdminTransportDashboard/AdminTransportDashboardApi";
import { useDispatch } from "react-redux";
import { setTimeRange } from "@/redux/features/AdminTransportDashboard/AdminTransportDashboardSlice";
import { TimeFilter } from "@/redux/types/AdminTransportDashboardtypes";

interface TimeRange {
  label: string;
  value: TimeFilter;
}

const TransportDashboard: React.FC = () => {
  const dispatch = useDispatch();
  const [timeRange, setTimeRangeState] = useState<TimeFilter>("LAST_7_DAYS");
  const [showTimeDropdown1, setShowTimeDropdown1] = useState<boolean>(false);
  const [showTimeDropdown2, setShowTimeDropdown2] = useState<boolean>(false);

  // Fetch data from API
  const {
    data: dashboardData,
    isLoading,
    error,
  } = useGetAdminTransportDashboardQuery({
    filter: timeRange,
  });

  const timeRanges: TimeRange[] = [
    { label: "Last 7 Days", value: "LAST_7_DAYS" },
    { label: "Last 15 Days", value: "LAST_15_DAYS" },
    { label: "Last 30 Days", value: "LAST_30_DAYS" },
    { label: "This Week", value: "THIS_WEEK" },
    { label: "This Month", value: "THIS_MONTH" },
  ];

  // Transform API data to match your chart structure
  const transformTransportData = () => {
    if (!dashboardData?.transportGraph.graph) return [];

    return dashboardData.transportGraph.graph.map((item) => ({
      day: item.dayName,
      requests: item.total,
    }));
  };

  const transformOperationalData = () => {
    if (!dashboardData?.operationalOverview.graph) return [];

    return dashboardData.operationalOverview.graph.map((item) => ({
      day: item.dayName,
      activeTrips: item.activeTrips,
      completedTransports: item.completedTransports,
      rescuedAnimals: item.totalAnimalsRescued,
      requests:
        item.activeTrips + item.completedTransports + item.totalAnimalsRescued, // For the line chart if needed
    }));
  };

  const handleTimeRangeChange = (range: TimeFilter) => {
    setTimeRangeState(range);
    dispatch(setTimeRange(range));
    setShowTimeDropdown1(false);
    setShowTimeDropdown2(false);
  };

  const transportData = transformTransportData();
  const operationalData = transformOperationalData();
  const selectedRange =
    timeRanges.find((r) => r.value === timeRange)?.label || "Last 7 Days";

  if (isLoading) {
    return (
      <div className="w-full bg-gray-50 mt-6 p-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading dashboard data...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full bg-gray-50 mt-6 p-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-500">Error loading dashboard data</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 mt-6 ">
      <div className="w-full mx-auto ">
        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Transport Request Activity */}
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                  Transport Request Activity
                </h2>
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  {selectedRange} traffic overview
                </p>
              </div>
              <div className="relative w-full sm:w-auto">
                <button
                  onClick={() => setShowTimeDropdown1(!showTimeDropdown1)}
                  className="w-full sm:w-auto flex items-center justify-between gap-2 px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                >
                  {selectedRange}
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${showTimeDropdown1 ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {showTimeDropdown1 && (
                  <div className="absolute right-0 mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    {timeRanges.map((range) => (
                      <button
                        key={range.value}
                        onClick={() => handleTimeRangeChange(range.value)}
                        className={`w-full text-left px-4 py-2 hover:bg-blue-50 hover:text-blue-600 first:rounded-t-lg last:rounded-b-lg text-sm transition ${timeRange === range.value
                            ? "bg-blue-100 text-blue-600 font-semibold"
                            : "text-gray-700"
                          }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="w-full h-64 md:h-80">
              {transportData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={transportData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <YAxis
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "none",
                        borderRadius: "8px",
                        color: "#fff",
                        padding: "12px",
                      }}
                      cursor={{ stroke: "#3b82f6", strokeWidth: 2 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="requests"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      dot={{ fill: "#3b82f6", r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500">No data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Operational Overview */}
          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                  Operational Overview
                </h2>
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  {selectedRange} operations summary
                </p>
              </div>
              <div className="relative w-full sm:w-auto">
                <button
                  onClick={() => setShowTimeDropdown2(!showTimeDropdown2)}
                  className="w-full sm:w-auto flex items-center justify-between gap-2 px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                >
                  {selectedRange}
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${showTimeDropdown2 ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {showTimeDropdown2 && (
                  <div className="absolute right-0 mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    {timeRanges.map((range) => (
                      <button
                        key={range.value}
                        onClick={() => handleTimeRangeChange(range.value)}
                        className={`w-full text-left px-4 py-2 hover:bg-blue-50 hover:text-blue-600 first:rounded-t-lg last:rounded-b-lg text-sm transition ${timeRange === range.value
                            ? "bg-blue-100 text-blue-600 font-semibold"
                            : "text-gray-700"
                          }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mb-4 flex flex-wrap gap-3 md:gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                <span className="text-xs md:text-sm text-gray-600">
                  Active Trips
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                <span className="text-xs md:text-sm text-gray-600">
                  Completed
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs md:text-sm text-gray-600">
                  Rescued Animals
                </span>
              </div>
            </div>

            <div className="w-full h-64 md:h-80">
              {operationalData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={operationalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <YAxis
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "none",
                        borderRadius: "8px",
                        color: "#fff",
                        padding: "12px",
                      }}
                    />
                    <Bar dataKey="activeTrips" stackId="a" fill="#f97316" />
                    <Bar
                      dataKey="completedTransports"
                      stackId="a"
                      fill="#4f46e5"
                    />
                    <Bar dataKey="rescuedAnimals" stackId="a" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500">No data available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportDashboard;
