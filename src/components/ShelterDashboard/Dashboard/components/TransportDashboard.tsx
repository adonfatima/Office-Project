// src/components/Dashboard/EnhancedDashboard.tsx
import React from "react";
import { AlertCircle } from "lucide-react";
import {
  useGetShelterChartStatsQuery,
  useGetShelterStatsQuery,
  useGetShelterTripStatsQuery,
} from "@/redux/features/driver/shelter/ShelterDashboardApi";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import NotificationsPanel from "./NotificationsPanel";

const TransportDashboard: React.FC = () => {
  const {
    data: chartData,
    isLoading: chartLoading,
    error: chartError,
  } = useGetShelterChartStatsQuery();

  const {
    data: tripData,
    isLoading: tripLoading,
    error: tripError,
  } = useGetShelterTripStatsQuery();

  const {
    data: statsData,
    isLoading: statsLoading,
    error: statsError,
  } = useGetShelterStatsQuery();

  // Get dashboard cards from Redux store - FIXED
  const dashboardCards = useAppSelector(
    (state) => state.shelterDashboard?.dashboardCards || []
  );

  console.log(statsData, dashboardCards);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-[#EF4444] text-white";
      case "medium":
        return "bg-[#FCD34D] text-[#78716C]";
      case "low":
        return "bg-gray-200 text-gray-700";
      default:
        return "bg-gray-500 text-white";
    }
  };
  console.log(getPriorityColor);

  // Donut chart calculations
  const calculateDonutChart = () => {
    const pending = chartData?.data?.pending || 0;
    const active = chartData?.data?.active || 0;
    const inTransit = chartData?.data?.inTransit || 0;
    const completed = chartData?.data?.completed || 0;

    const total = pending + active + inTransit + completed;

    // Calculate cumulative percentages for strokeDashoffset
    const circumference = 2 * Math.PI * 35; // radius = 35

    if (total === 0) {
      return {
        total,
        circumference,
        segments: [],
      };
    }

    // Calculate percentages
    const completedPercentage = (completed / total) * 100;
    const inTransitPercentage = (inTransit / total) * 100;
    const activePercentage = (active / total) * 100;
    const pendingPercentage = (pending / total) * 100;

    return {
      total,
      circumference,
      segments: [
        {
          color: "#3B82F6", // blue
          percentage: inTransitPercentage,
          offset: 0,
          label: "In Transit",
          count: inTransit,
        },
        {
          color: "#EF4444", // red
          percentage: pendingPercentage,
          offset: (inTransitPercentage / 100) * circumference,
          label: "Pending",
          count: pending,
        },
        {
          color: "#F59E0B", // amber
          percentage: activePercentage,
          offset:
            ((inTransitPercentage + pendingPercentage) / 100) * circumference,
          label: "Active",
          count: active,
        },
        {
          color: "#22C55E", // green
          percentage: completedPercentage,
          offset:
            ((inTransitPercentage + pendingPercentage + activePercentage) /
              100) *
            circumference,
          label: "Completed",
          count: completed,
        },
      ],
    };
  };

  const chartCalculations = calculateDonutChart();
  // const suggestedActions = getSuggestedActions();

  // Combined loading state
  const isLoading = chartLoading || tripLoading || statsLoading;
  const hasError = chartError || tripError || statsError;

  if (isLoading) {
    return (
      <div className="w-full bg-white">
        <div className="w-full mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-6 h-[500px] animate-pulse"
              >
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-6"></div>
                <div className="space-y-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-12 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="w-full bg-white">
        <div className="w-full mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-6 text-center"
              >
                <div className="text-red-500 mb-4">
                  <AlertCircle className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Unable to Load Data
                </h3>
                <p className="text-gray-600 text-sm">
                  Please refresh the page or try again later.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Shelter capacity calculations
  const totalCapacity = 120; // This should ideally come from API
  const animalsInTransit = chartData?.data?.inTransit || 0;
  const incomingAnimals = tripData?.data?.incomingAnimals || 0;
  const availableSpace = Math.max(
    0,
    totalCapacity - (animalsInTransit + incomingAnimals)
  );
  const occupancyPercentage =
    totalCapacity > 0
      ? ((totalCapacity - availableSpace) / totalCapacity) * 100
      : 0;

  return (
    <div className="w-full bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        .dashboard-container * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
      `}</style>

      <div className="w-full mx-auto dashboard-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Trip Status Overview */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-[17px] font-semibold text-gray-900 mb-1 leading-tight">
              Trip Status Overview
            </h2>
            <p className="text-[13px] text-gray-500 mb-6 leading-tight">
              Distribution of all transport requests
            </p>

            <div className="flex flex-col items-center">
              {/* Donut Chart - DYNAMIC */}
              <div className="relative w-48 h-48 mb-6">
                <svg
                  className="transform -rotate-90 w-48 h-48"
                  viewBox="0 0 100 100"
                >
                  {chartCalculations.segments.map(
                    (segment, index) =>
                      segment.percentage > 0 && (
                        <circle
                          key={index}
                          cx="50"
                          cy="50"
                          r="35"
                          fill="none"
                          stroke={segment.color}
                          strokeWidth="16"
                          strokeDasharray={`${
                            (segment.percentage / 100) *
                            chartCalculations.circumference
                          } ${chartCalculations.circumference}`}
                          strokeDashoffset={-segment.offset}
                          strokeLinecap="butt"
                        />
                      )
                  )}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-[40px] font-bold text-gray-900 leading-none">
                    {chartData?.data?.percentCompleted || 0}%
                  </div>
                  <div className="text-[11px] text-gray-500 text-center mt-1">
                    Transport Request
                  </div>
                </div>
              </div>

              {/* Legend - DYNAMIC */}
              <div className="w-full space-y-[10px]">
                {chartCalculations.segments.map((segment) => (
                  <div
                    key={segment.label}
                    className="flex items-center justify-between text-[13px]"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-sm"
                        style={{ backgroundColor: segment.color }}
                      ></div>
                      <span className="text-gray-700">
                        {segment.label}: {segment.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <NotificationsPanel></NotificationsPanel>

          {/* Shelter Capacity */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-[17px] font-semibold text-gray-900 mb-1 leading-tight">
              Shelter Capacity
            </h2>
            <p className="text-[13px] text-gray-500 mb-6 leading-tight">
              Animals in transit vs capacity
            </p>

            <div className="space-y-5">
              {/* Current Occupancy - DYNAMIC */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-medium text-gray-700">
                    Current Occupancy
                  </span>
                  <span className="text-[15px] font-bold text-gray-900">
                    {Math.round(occupancyPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#3B82F6] h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.round(occupancyPercentage)}%` }}
                  ></div>
                </div>
              </div>

              {/* Animals In Transit - DYNAMIC */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-medium text-gray-700">
                    Animals In Transit
                  </span>
                  <span className="text-[15px] font-bold text-gray-900">
                    {animalsInTransit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#22C55E] h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        (animalsInTransit / totalCapacity) * 100
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Stats List */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-[13px] text-gray-700">
                    Total Capacity
                  </span>
                  <span className="text-[17px] font-bold text-[#3B82F6]">
                    {totalCapacity}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-[13px] text-gray-700">
                    Available Space
                  </span>
                  <span className="text-[17px] font-bold text-[#3B82F6]">
                    {availableSpace}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-[13px] text-gray-700">Incoming</span>
                  <span className="text-[17px] font-bold text-[#22C55E]">
                    +{incomingAnimals}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-[13px] text-gray-700">Outgoing</span>
                  <span className="text-[17px] font-bold text-[#3B82F6]">
                    -{chartData?.data?.active || 0}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportDashboard;
