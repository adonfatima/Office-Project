// src/components/Dashboard/VetDashboard.tsx (আপডেটেড ভার্সন)
import React from "react";
import { Bell, AlertCircle, Truck, FileText, Eye } from "lucide-react";
import {
  useGetVetChartStatsQuery,
  useGetVetStatsQuery,
} from "@/redux/features/VetDashboardCard/VetDashboardCardApi";
import {
  useGetVetNotificationsQuery,
  useMarkAllNotificationsAsReadMutation,
} from "@/redux/features/vetNotification/vetNotificationApi";
// import { VetNotification } from "@/redux/types/vetNotificationTypes";

const TransportDashboard: React.FC = () => {
  const {
    data: statsData,
    isLoading: statsLoading,
    error: statsError,
  } = useGetVetStatsQuery();
  const {
    data: chartData,
    isLoading: chartLoading,
    error: chartError,
  } = useGetVetChartStatsQuery();
  const {
    data: notificationsData,
    isLoading: notificationsLoading,
    error: notificationsError,
    // refetch: refetchNotifications,
  } = useGetVetNotificationsQuery({ limit: 5 });

  const [markAllAsRead] = useMarkAllNotificationsAsReadMutation();

  const getNotificationIcon = (type: string, recordType: string) => {
    if (type.includes("transport") || recordType === "Transport") {
      return <Truck className="w-5 h-5 text-white" />;
    } else if (
      type.includes("document") ||
      recordType === "ShelterDocument" ||
      recordType === "VetDocument"
    ) {
      return <FileText className="w-5 h-5 text-white" />;
    } else if (type.includes("health") || recordType === "HealthReport") {
      return <AlertCircle className="w-5 h-5 text-white" />;
    }
    return <Bell className="w-5 h-5 text-white" />;
  };

  const getNotificationColor = (type: string, recordType: string) => {
    if (type.includes("transport") || recordType === "Transport") {
      return "bg-blue-600";
    } else if (
      type.includes("document") ||
      recordType === "ShelterDocument" ||
      recordType === "VetDocument"
    ) {
      return "bg-green-600";
    } else if (type.includes("health") || recordType === "HealthReport") {
      return "bg-red-600";
    }
    return "bg-purple-600";
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800)
      return `${Math.floor(diffInSeconds / 86400)}d ago`;

    return date.toLocaleDateString();
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };

  // const handleViewAll = () => {
  //   // Navigate to notifications page or show all notifications
  //   window.location.href = "/vet-dashboard/notifications";
  // };

  const calculateChartPercentages = () => {
    if (!chartData?.data)
      return {
        total: 0,
        percentages: { completed: 0, active: 0, pending: 0, inProgress: 0 },
      };

    const {
      total,
      inProgress = 0,
      pending = 0,
      active = 0,
      completed = 0,
    } = chartData.data;

    if (total === 0)
      return {
        total: 0,
        percentages: { completed: 0, active: 0, pending: 0, inProgress: 0 },
      };

    return {
      total,
      percentages: {
        completed: (completed / total) * 100,
        active: (active / total) * 100,
        pending: (pending / total) * 100,
        inProgress: (inProgress / total) * 100,
      },
    };
  };

  const calculateStrokeDashOffsets = () => {
    const circumference = 2 * Math.PI * 90;
    const { percentages } = calculateChartPercentages();

    const completedOffset = 0;
    const activeOffset = (percentages.completed / 100) * circumference;
    const pendingOffset =
      ((percentages.completed + percentages.active) / 100) * circumference;
    const inProgressOffset =
      ((percentages.completed + percentages.active + percentages.pending) /
        100) *
      circumference;

    return {
      circumference,
      completedOffset,
      activeOffset,
      pendingOffset,
      inProgressOffset,
    };
  };

  const isLoading = statsLoading || chartLoading || notificationsLoading;
  const hasError = statsError || chartError || notificationsError;

  if (isLoading) {
    return (
      <div className="h-[552px] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="h-[552px] bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-500">
          <AlertCircle className="w-12 h-12 mx-auto mb-4" />
          <p>Error loading dashboard data. Please try again later.</p>
        </div>
      </div>
    );
  }

  // const { percentages } = calculateChartPercentages();
  const {
    circumference,
    completedOffset,
    activeOffset,
    pendingOffset,
    inProgressOffset,
  } = calculateStrokeDashOffsets();

  // Calculate total percentage for center display
  const totalCompletedPercentage = chartData?.data.totalPercentage || 0;

  // Calculate unread count
  const unreadCount =
    notificationsData?.data.filter((n) => !n.read).length || 0;

  return (
    <div className="h-[552px] bg-gray-50">
      <div className="flex flex-wrap lg:flex-row gap-5">
        {/* Certification Status Overview */}
        <div className="w-full lg:w-[calc(32.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">
            Certification Status Overview
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Distribution of all certification requests
          </p>

          <div className="flex flex-col md:flex-row lg:flex-col items-center gap-8">
            {/* Donut Chart */}
            <div className="relative w-64 h-64">
              <svg
                className="transform -rotate-90 w-full h-full"
                viewBox="0 0 200 200"
              >
                {/* Background circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="#f3f4f6"
                  strokeWidth="20"
                />

                {/* In Progress - Blue (first segment from 12 o'clock) */}
                {chartData?.data.inProgress &&
                  chartData?.data.inProgress > 0 && (
                    <circle
                      cx="100"
                      cy="100"
                      r="90"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="20"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference - inProgressOffset}
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />
                  )}

                {/* Pending - Red */}
                {chartData?.data.pending && chartData?.data.pending > 0 && (
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="20"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - pendingOffset}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                )}

                {/* Active - Yellow */}
                {chartData?.data.active && chartData?.data.active > 0 && (
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="20"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - activeOffset}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                )}

                {/* Completed - Green */}
                {chartData?.data.completed && chartData?.data.completed > 0 && (
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="20"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - completedOffset}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-4xl font-bold text-gray-900">
                  {totalCompletedPercentage}%
                </div>
                <div className="text-sm text-gray-600 text-center">
                  Total: {chartData?.data.total || 0}
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-3 w-full md:w-auto">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-blue-500" />
                <span className="text-sm text-gray-700 flex-1">
                  In Progress:{" "}
                  <span className="font-semibold">
                    {chartData?.data.inProgress || 0}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-red-500" />
                <span className="text-sm text-gray-700 flex-1">
                  Pending:{" "}
                  <span className="font-semibold">
                    {chartData?.data.pending || 0}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-yellow-500" />
                <span className="text-sm text-gray-700 flex-1">
                  Active:{" "}
                  <span className="font-semibold">
                    {chartData?.data.active || 0}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-green-500" />
                <span className="text-sm text-gray-700 flex-1">
                  Completed:{" "}
                  <span className="font-semibold">
                    {chartData?.data.completed || 0}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="w-full lg:w-[calc(33.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold text-gray-900">
                Notifications
              </h2>
              {unreadCount > 0 && (
                <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                >
                  <Eye className="w-4 h-4" />
                  Mark all read
                </button>
              )}
              {/* <button
                onClick={handleViewAll}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View All
              </button> */}
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-6">
            Latest updates and activities
          </p>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2">
            {notificationsData?.data.length === 0 ? (
              <div className="text-center py-8">
                <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No notifications yet</p>
              </div>
            ) : (
              notificationsData?.data.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
                    notification.read
                      ? "border-gray-200 bg-white"
                      : "border-blue-200 bg-blue-50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getNotificationColor(
                      notification.type,
                      notification.meta.recordType
                    )}`}
                  >
                    {getNotificationIcon(
                      notification.type,
                      notification.meta.recordType
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {notification.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-500 whitespace-nowrap">
                          {getTimeAgo(notification.createdAt)}
                        </span>
                      </div>
                    </div>

                    {/* Meta information */}
                    {(notification.meta.others.animalName ||
                      notification.meta.others.documentName) && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {notification.meta.others.animalName && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            Animal: {notification.meta.others.animalName}
                          </span>
                        )}
                        {notification.meta.others.documentName && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Document: {notification.meta.others.documentName}
                          </span>
                        )}
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {notification.meta.performedBy}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Certification Overview */}
        <div className="w-full lg:w-[calc(33.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">
            Certification Overview
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Summary of certification status
          </p>

          <div className="space-y-6">
            {/* Pending Certifications Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Pending Certifications
                </span>
                <span className="text-sm font-bold text-gray-900">
                  {statsData?.data.pendingCertificates.pending || 0}
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500 rounded-full"
                  style={{
                    width: `${
                      statsData?.data.pendingCertificates.total
                        ? (statsData.data.pendingCertificates.pending /
                            statsData.data.pendingCertificates.total) *
                          100
                        : 0
                    }%`,
                  }}
                ></div>
              </div>
            </div>

            {/* Transport Request Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Approved Transport Requests
                </span>
                <span className="text-sm font-bold text-gray-900">
                  {statsData?.data.transportRequest.approved || 0}
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-600 rounded-full"
                  style={{
                    width: `${
                      statsData?.data.transportRequest.total
                        ? (statsData.data.transportRequest.approved /
                            statsData.data.transportRequest.total) *
                          100
                        : 0
                    }%`,
                  }}
                ></div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Total Animals Requiring Visit
                </span>
                <span className="text-sm font-semibold text-blue-600">
                  {statsData?.data.animalRequiringVetVisit.total || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Completed Transports
                </span>
                <span className="text-sm font-semibold text-blue-600">
                  {statsData?.data.transportRequest.completed || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Health Certificates Issued
                </span>
                <span className="text-sm font-semibold text-blue-600">
                  {statsData?.data.healthCertificates.total || 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportDashboard;

// // components/Dashboard/VetDashboard.tsx
// import React from "react";
// import { Dog, AlertCircle, CheckCircle, Truck, FileText } from "lucide-react";
// import { Link } from "react-router-dom";
// import {
//   useGetVetChartStatsQuery,
//   useGetVetStatsQuery,
// } from "@/redux/features/VetDashboardCard/VetDashboardCardApi";

// interface Activity {
//   id: number;
//   name: string;
//   breed: string;
//   description: string;
//   status: "completed" | "scheduled" | "flagged";
// }

// const TransportDashboard: React.FC = () => {
//   const {
//     data: statsData,
//     isLoading: statsLoading,
//     error: statsError,
//   } = useGetVetStatsQuery();
//   const {
//     data: chartData,
//     isLoading: chartLoading,
//     error: chartError,
//   } = useGetVetChartStatsQuery();

//   const activities: Activity[] = [
//     {
//       id: 1,
//       name: "Max",
//       breed: "Golden Retriever",
//       description: "Cleared for transport after health check.",
//       status: "completed",
//     },
//     {
//       id: 2,
//       name: "Charlie",
//       breed: "Beagle",
//       description: "Latest vet report uploaded for review.",
//       status: "scheduled",
//     },
//     {
//       id: 3,
//       name: "Bella",
//       breed: "Labrador",
//       description: "Requires further health assessment.",
//       status: "flagged",
//     },
//   ];

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "completed":
//         return "bg-green-500 text-white";
//       case "scheduled":
//         return "bg-blue-500 text-white";
//       case "flagged":
//         return "bg-red-100 text-red-600";
//       default:
//         return "bg-gray-500 text-white";
//     }
//   };

//   const getStatusText = (status: string) => {
//     switch (status) {
//       case "completed":
//         return "Completed";
//       case "scheduled":
//         return "Scheduled";
//       case "flagged":
//         return "Flagged";
//       default:
//         return status;
//     }
//   };

//   const calculateChartPercentages = () => {
//     if (!chartData?.data)
//       return {
//         total: 0,
//         percentages: { completed: 0, active: 0, pending: 0, inProgress: 0 },
//       };

//     const {
//       total,
//       inProgress = 0,
//       pending = 0,
//       active = 0,
//       completed = 0,
//     } = chartData.data;

//     if (total === 0)
//       return {
//         total: 0,
//         percentages: { completed: 0, active: 0, pending: 0, inProgress: 0 },
//       };

//     return {
//       total,
//       percentages: {
//         completed: (completed / total) * 100,
//         active: (active / total) * 100,
//         pending: (pending / total) * 100,
//         inProgress: (inProgress / total) * 100,
//       },
//     };
//   };

//   const calculateStrokeDashOffsets = () => {
//     const circumference = 2 * Math.PI * 90;
//     const { percentages } = calculateChartPercentages();

//     const completedOffset = 0;
//     const activeOffset = (percentages.completed / 100) * circumference;
//     const pendingOffset =
//       ((percentages.completed + percentages.active) / 100) * circumference;
//     const inProgressOffset =
//       ((percentages.completed + percentages.active + percentages.pending) /
//         100) *
//       circumference;

//     return {
//       circumference,
//       completedOffset,
//       activeOffset,
//       pendingOffset,
//       inProgressOffset,
//     };
//   };

//   const isLoading = statsLoading || chartLoading;
//   const hasError = statsError || chartError;

//   if (isLoading) {
//     return (
//       <div className="h-[552px] bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading dashboard data...</p>
//         </div>
//       </div>
//     );
//   }

//   if (hasError) {
//     return (
//       <div className="h-[552px] bg-gray-50 flex items-center justify-center">
//         <div className="text-center text-red-500">
//           <AlertCircle className="w-12 h-12 mx-auto mb-4" />
//           <p>Error loading dashboard data. Please try again later.</p>
//         </div>
//       </div>
//     );
//   }

//   const { percentages } = calculateChartPercentages();
//   const {
//     circumference,
//     completedOffset,
//     activeOffset,
//     pendingOffset,
//     inProgressOffset,
//   } = calculateStrokeDashOffsets();

//   // Calculate total percentage for center display
//   const totalCompletedPercentage = chartData?.data.totalPercentage || 0;

//   return (
//     <div className="h-[552px] bg-gray-50">
//       <div className="flex flex-wrap lg:flex-row gap-5">
//         {/* Certification Status Overview */}
//         {/* w-full for small screens, lg:w-1/3 to take up approx 1/3 of the space on large screens */}
//         <div className="w-full lg:w-[calc(32.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-900 mb-1">
//             Certification Status Overview
//           </h2>
//           <p className="text-sm text-gray-500 mb-6">
//             Distribution of all certification requests
//           </p>

//           <div className="flex flex-col md:flex-row lg:flex-col items-center gap-8">
//             {/* Donut Chart */}
//             <div className="relative w-64 h-64">
//               <svg
//                 className="transform -rotate-90 w-full h-full"
//                 viewBox="0 0 200 200"
//               >
//                 {/* Background circle */}
//                 <circle
//                   cx="100"
//                   cy="100"
//                   r="90"
//                   fill="none"
//                   stroke="#f3f4f6"
//                   strokeWidth="20"
//                 />

//                 {/* In Progress - Blue (first segment from 12 o'clock) */}
//                 {chartData?.data.inProgress > 0 && (
//                   <circle
//                     cx="100"
//                     cy="100"
//                     r="90"
//                     fill="none"
//                     stroke="#3b82f6"
//                     strokeWidth="20"
//                     strokeDasharray={circumference}
//                     strokeDashoffset={circumference - inProgressOffset}
//                     strokeLinecap="round"
//                     className="transition-all duration-300"
//                   />
//                 )}

//                 {/* Pending - Red */}
//                 {chartData?.data.pending > 0 && (
//                   <circle
//                     cx="100"
//                     cy="100"
//                     r="90"
//                     fill="none"
//                     stroke="#ef4444"
//                     strokeWidth="20"
//                     strokeDasharray={circumference}
//                     strokeDashoffset={circumference - pendingOffset}
//                     strokeLinecap="round"
//                     className="transition-all duration-300"
//                   />
//                 )}

//                 {/* Active - Yellow */}
//                 {chartData?.data.active > 0 && (
//                   <circle
//                     cx="100"
//                     cy="100"
//                     r="90"
//                     fill="none"
//                     stroke="#f59e0b"
//                     strokeWidth="20"
//                     strokeDasharray={circumference}
//                     strokeDashoffset={circumference - activeOffset}
//                     strokeLinecap="round"
//                     className="transition-all duration-300"
//                   />
//                 )}

//                 {/* Completed - Green */}
//                 {chartData?.data.completed > 0 && (
//                   <circle
//                     cx="100"
//                     cy="100"
//                     r="90"
//                     fill="none"
//                     stroke="#10b981"
//                     strokeWidth="20"
//                     strokeDasharray={circumference}
//                     strokeDashoffset={circumference - completedOffset}
//                     strokeLinecap="round"
//                     className="transition-all duration-300"
//                   />
//                 )}
//               </svg>
//               <div className="absolute inset-0 flex flex-col items-center justify-center">
//                 <div className="text-4xl font-bold text-gray-900">
//                   {totalCompletedPercentage}%
//                 </div>
//                 <div className="text-sm text-gray-600 text-center">
//                   Total: {chartData?.data.total || 0}
//                 </div>
//               </div>
//             </div>

//             {/* Legend */}
//             <div className="space-y-3 w-full md:w-auto">
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 rounded bg-blue-500" />
//                 <span className="text-sm text-gray-700 flex-1">
//                   In Progress:{" "}
//                   <span className="font-semibold">
//                     {chartData?.data.inProgress || 0}
//                   </span>
//                 </span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 rounded bg-red-500" />
//                 <span className="text-sm text-gray-700 flex-1">
//                   Pending:{" "}
//                   <span className="font-semibold">
//                     {chartData?.data.pending || 0}
//                   </span>
//                 </span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 rounded bg-yellow-500" />
//                 <span className="text-sm text-gray-700 flex-1">
//                   Active:{" "}
//                   <span className="font-semibold">
//                     {chartData?.data.active || 0}
//                   </span>
//                 </span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 rounded bg-green-500" />
//                 <span className="text-sm text-gray-700 flex-1">
//                   Completed:{" "}
//                   <span className="font-semibold">
//                     {chartData?.data.completed || 0}
//                   </span>
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* AI Suggested Actions */}
//         {/* w-full for small screens, lg:w-1/3 to take up approx 1/3 of the space on large screens */}
//         {/* <div className="w-full lg:w-[calc(33.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
//           <div className="flex items-center justify-between mb-1">
//             <h2 className="text-xl font-semibold text-gray-900">
//               AI Suggested Actions
//             </h2>
//             <Link
//               to="/vet-dashboard/animals"
//               className="text-sm text-blue-600 hover:text-blue-700 font-medium"
//             >
//               View All
//             </Link>
//           </div>
//           <p className="text-sm text-gray-500 mb-6">
//             Smart Insights to Enhance Operations
//           </p>

//           <div className="space-y-3">
//             {activities.map((activity) => (
//               <div
//                 key={activity.id}
//                 className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
//               >
//                 <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
//                   <Dog className="w-5 h-5 text-white" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2 mb-1">
//                     <h3 className="font-semibold text-gray-900 text-sm">
//                       {activity.name}
//                       <span className="text-gray-500"> - {activity.breed}</span>
//                     </h3>
//                     <span
//                       className={`${getStatusColor(
//                         activity.status
//                       )} text-xs px-2 py-0.5 rounded font-medium whitespace-nowrap`}
//                     >
//                       {getStatusText(activity.status)}
//                     </span>
//                   </div>
//                   <p className="text-sm text-gray-600">{activity.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div> */}

//         {/* Certification Overview */}
//         {/* w-full for small screens, lg:w-1/3 to take up approx 1/3 of the space on large screens */}
//         <div className="w-full lg:w-[calc(33.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-900 mb-1">
//             Certification Overview
//           </h2>
//           <p className="text-sm text-gray-500 mb-6">
//             Summary of certification status
//           </p>

//           <div className="space-y-6">
//             {/* Pending Certifications Progress */}
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm font-medium text-gray-700">
//                   Pending Certifications
//                 </span>
//                 <span className="text-sm font-bold text-gray-900">
//                   {statsData?.data.pendingCertificates.pending || 0}
//                 </span>
//               </div>
//               <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-red-500 rounded-full"
//                   style={{
//                     width: `${
//                       statsData?.data.pendingCertificates.total
//                         ? (statsData.data.pendingCertificates.pending /
//                             statsData.data.pendingCertificates.total) *
//                           100
//                         : 0
//                     }%`,
//                   }}
//                 ></div>
//               </div>
//             </div>

//             {/* Transport Request Progress */}
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm font-medium text-gray-700">
//                   Approved Transport Requests
//                 </span>
//                 <span className="text-sm font-bold text-gray-900">
//                   {statsData?.data.transportRequest.approved || 0}
//                 </span>
//               </div>
//               <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-green-600 rounded-full"
//                   style={{
//                     width: `${
//                       statsData?.data.transportRequest.total
//                         ? (statsData.data.transportRequest.approved /
//                             statsData.data.transportRequest.total) *
//                           100
//                         : 0
//                     }%`,
//                   }}
//                 ></div>
//               </div>
//             </div>

//             {/* Stats Grid */}
//             <div className="pt-4 border-t border-gray-200 space-y-3">
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-600">
//                   Total Animals Requiring Visit
//                 </span>
//                 <span className="text-sm font-semibold text-blue-600">
//                   {statsData?.data.animalRequiringVetVisit.total || 0}
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-600">
//                   Completed Transports
//                 </span>
//                 <span className="text-sm font-semibold text-blue-600">
//                   {statsData?.data.transportRequest.completed || 0}
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-600">
//                   Health Certificates Issued
//                 </span>
//                 <span className="text-sm font-semibold text-blue-600">
//                   {statsData?.data.healthCertificates.total || 0}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TransportDashboard;

// // components/Dashboard/VetDashboard.tsx
// import React from "react";
// import { Dog, AlertCircle, CheckCircle, Truck, FileText } from "lucide-react";
// import { Link } from "react-router-dom";
// import {
//   useGetVetChartStatsQuery,
//   useGetVetStatsQuery,
// } from "@/redux/features/VetDashboardCard/VetDashboardCardApi";

// interface Activity {
//   id: number;
//   name: string;
//   breed: string;
//   description: string;
//   status: "completed" | "scheduled" | "flagged";
// }

// const TransportDashboard: React.FC = () => {
//   const {
//     data: statsData,
//     isLoading: statsLoading,
//     error: statsError,
//   } = useGetVetStatsQuery();
//   const {
//     data: chartData,
//     isLoading: chartLoading,
//     error: chartError,
//   } = useGetVetChartStatsQuery();

//   const activities: Activity[] = [
//     {
//       id: 1,
//       name: "Max",
//       breed: "Golden Retriever",
//       description: "Cleared for transport after health check.",
//       status: "completed",
//     },
//     {
//       id: 2,
//       name: "Charlie",
//       breed: "Beagle",
//       description: "Latest vet report uploaded for review.",
//       status: "scheduled",
//     },
//     {
//       id: 3,
//       name: "Bella",
//       breed: "Labrador",
//       description: "Requires further health assessment.",
//       status: "flagged",
//     },
//   ];

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "completed":
//         return "bg-green-500 text-white";
//       case "scheduled":
//         return "bg-blue-500 text-white";
//       case "flagged":
//         return "bg-red-100 text-red-600";
//       default:
//         return "bg-gray-500 text-white";
//     }
//   };

//   const getStatusText = (status: string) => {
//     switch (status) {
//       case "completed":
//         return "Completed";
//       case "scheduled":
//         return "Scheduled";
//       case "flagged":
//         return "Flagged";
//       default:
//         return status;
//     }
//   };

//   const calculateChartPercentages = () => {
//     if (!chartData?.data)
//       return {
//         total: 0,
//         percentages: { completed: 0, active: 0, pending: 0, inProgress: 0 },
//       };

//     const {
//       total,
//       inProgress = 0,
//       pending = 0,
//       active = 0,
//       completed = 0,
//     } = chartData.data;

//     if (total === 0)
//       return {
//         total: 0,
//         percentages: { completed: 0, active: 0, pending: 0, inProgress: 0 },
//       };

//     return {
//       total,
//       percentages: {
//         completed: (completed / total) * 100,
//         active: (active / total) * 100,
//         pending: (pending / total) * 100,
//         inProgress: (inProgress / total) * 100,
//       },
//     };
//   };

//   const calculateStrokeDashOffsets = () => {
//     const circumference = 2 * Math.PI * 70;
//     const { percentages } = calculateChartPercentages();

//     const completedOffset = 0;
//     const activeOffset = (percentages.completed / 100) * circumference;
//     const pendingOffset =
//       ((percentages.completed + percentages.active) / 100) * circumference;
//     const inProgressOffset =
//       ((percentages.completed + percentages.active + percentages.pending) /
//         100) *
//       circumference;

//     return {
//       circumference,
//       completedOffset,
//       activeOffset,
//       pendingOffset,
//       inProgressOffset,
//     };
//   };

//   const isLoading = statsLoading || chartLoading;
//   const hasError = statsError || chartError;

//   if (isLoading) {
//     return (
//       <div className="w-full bg-gray-50 min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading dashboard data...</p>
//         </div>
//       </div>
//     );
//   }

//   if (hasError) {
//     return (
//       <div className="w-full bg-gray-50 min-h-screen flex items-center justify-center">
//         <div className="text-center text-red-500">
//           <AlertCircle className="w-12 h-12 mx-auto mb-4" />
//           <p>Error loading dashboard data. Please try again later.</p>
//         </div>
//       </div>
//     );
//   }

//   const { percentages } = calculateChartPercentages();
//   const {
//     circumference,
//     completedOffset,
//     activeOffset,
//     pendingOffset,
//     inProgressOffset,
//   } = calculateStrokeDashOffsets();

//   // Calculate total percentage for center display
//   const totalCompletedPercentage = chartData?.data.totalPercentage || 0;

//   return (
//     <div className="w-full bg-gray-50 p-4 md:p-6">
//       <div className="w-full mx-auto max-w-7xl">
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
//           {/* Pending Certificates Card */}
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <div className="flex items-center justify-between mb-2">
//               <div className="p-2 bg-blue-50 rounded-lg">
//                 <FileText className="w-5 h-5 text-blue-500" />
//               </div>
//               <span
//                 className={`text-sm font-medium ${
//                   statsData?.data.pendingCertificates.pending > 0
//                     ? "text-red-500"
//                     : "text-green-500"
//                 }`}
//               >
//                 {statsData?.data.pendingCertificates.pending} pending
//               </span>
//             </div>
//             <h3 className="text-lg font-bold text-gray-800">
//               {statsData?.data.pendingCertificates.total}
//             </h3>
//             <p className="text-sm text-gray-500">
//               {statsData?.data.pendingCertificates.label}
//             </p>
//             <div className="mt-2 text-xs text-gray-400">
//               {statsData?.data.pendingCertificates.moreThanLastMonth}
//             </div>
//           </div>

//           {/* Certified For Transport Card */}
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <div className="flex items-center justify-between mb-2">
//               <div className="p-2 bg-green-50 rounded-lg">
//                 <CheckCircle className="w-5 h-5 text-green-500" />
//               </div>
//             </div>
//             <h3 className="text-lg font-bold text-gray-800">
//               {statsData?.data.certifiedForTransport.total}
//             </h3>
//             <p className="text-sm text-gray-500">
//               {statsData?.data.certifiedForTransport.label}
//             </p>
//             <div className="mt-2 text-xs text-gray-400">
//               {statsData?.data.certifiedForTransport.moreThanLastMonth}
//             </div>
//           </div>

//           {/* Animals Requiring Vet Visit Card */}
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <div className="flex items-center justify-between mb-2">
//               <div className="p-2 bg-red-50 rounded-lg">
//                 <AlertCircle className="w-5 h-5 text-red-500" />
//               </div>
//             </div>
//             <h3 className="text-lg font-bold text-gray-800">
//               {statsData?.data.animalRequiringVetVisit.total}
//             </h3>
//             <p className="text-sm text-gray-500">
//               {statsData?.data.animalRequiringVetVisit.label}
//             </p>
//           </div>

//           {/* Transport Request Card */}
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <div className="flex items-center justify-between mb-2">
//               <div className="p-2 bg-purple-50 rounded-lg">
//                 <Truck className="w-5 h-5 text-purple-500" />
//               </div>
//               <div className="flex gap-2">
//                 <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
//                   {statsData?.data.transportRequest.completed} done
//                 </span>
//                 <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
//                   {statsData?.data.transportRequest.approved} approved
//                 </span>
//               </div>
//             </div>
//             <h3 className="text-lg font-bold text-gray-800">
//               {statsData?.data.transportRequest.total}
//             </h3>
//             <p className="text-sm text-gray-500">
//               {statsData?.data.transportRequest.label}
//             </p>
//           </div>

//           {/* Health Certificates Card */}
//           <div className="bg-white rounded-lg shadow-sm p-4">
//             <div className="flex items-center justify-between mb-2">
//               <div className="p-2 bg-teal-50 rounded-lg">
//                 <FileText className="w-5 h-5 text-teal-500" />
//               </div>
//             </div>
//             <h3 className="text-lg font-bold text-gray-800">
//               {statsData?.data.healthCertificates.total}
//             </h3>
//             <p className="text-sm text-gray-500">
//               {statsData?.data.healthCertificates.label}
//             </p>
//             <div className="mt-2 text-xs text-gray-400">
//               {statsData?.data.healthCertificates.moreThanLastMonth}
//             </div>
//           </div>
//         </div>

//         {/* Main Dashboard Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
//           {/* Certification Status Overview */}
//           <div className="bg-white rounded-lg shadow-sm p-6">
//             <h2 className="text-lg font-semibold text-gray-800 mb-2">
//               Certification Status Overview
//             </h2>
//             <p className="text-sm text-gray-500 mb-6">
//               Distribution of all certification requests
//             </p>

//             <div className="flex flex-col items-center">
//               {/* Donut Chart */}
//               <div className="relative w-48 h-48 mb-6">
//                 <svg
//                   className="transform -rotate-90 w-48 h-48"
//                   viewBox="0 0 192 192"
//                 >
//                   {/* Background circle */}
//                   <circle
//                     cx="96"
//                     cy="96"
//                     r="70"
//                     fill="none"
//                     stroke="#f3f4f6"
//                     strokeWidth="28"
//                   />

//                   {/* In Progress - Blue (first segment from 12 o'clock) */}
//                   {chartData?.data.inProgress > 0 && (
//                     <circle
//                       cx="96"
//                       cy="96"
//                       r="70"
//                       fill="none"
//                       stroke="#3b82f6"
//                       strokeWidth="28"
//                       strokeDasharray={circumference}
//                       strokeDashoffset={circumference - inProgressOffset}
//                       strokeLinecap="round"
//                     />
//                   )}

//                   {/* Pending - Red */}
//                   {chartData?.data.pending > 0 && (
//                     <circle
//                       cx="96"
//                       cy="96"
//                       r="70"
//                       fill="none"
//                       stroke="#ef4444"
//                       strokeWidth="28"
//                       strokeDasharray={circumference}
//                       strokeDashoffset={circumference - pendingOffset}
//                       strokeLinecap="round"
//                     />
//                   )}

//                   {/* Active - Yellow */}
//                   {chartData?.data.active > 0 && (
//                     <circle
//                       cx="96"
//                       cy="96"
//                       r="70"
//                       fill="none"
//                       stroke="#f59e0b"
//                       strokeWidth="28"
//                       strokeDasharray={circumference}
//                       strokeDashoffset={circumference - activeOffset}
//                       strokeLinecap="round"
//                     />
//                   )}

//                   {/* Completed - Green */}
//                   {chartData?.data.completed > 0 && (
//                     <circle
//                       cx="96"
//                       cy="96"
//                       r="70"
//                       fill="none"
//                       stroke="#10b981"
//                       strokeWidth="28"
//                       strokeDasharray={circumference}
//                       strokeDashoffset={circumference - completedOffset}
//                       strokeLinecap="round"
//                     />
//                   )}
//                 </svg>
//                 <div className="absolute inset-0 flex flex-col items-center justify-center">
//                   <div className="text-3xl font-bold text-gray-800">
//                     {totalCompletedPercentage}%
//                   </div>
//                   <div className="text-xs text-gray-500 text-center">
//                     Total: {chartData?.data.total || 0}
//                   </div>
//                 </div>
//               </div>

//               {/* Legend */}
//               <div className="w-full space-y-2">
//                 <div className="flex items-center justify-between text-sm">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 rounded-full bg-blue-500"></div>
//                     <span className="text-gray-700">
//                       In Progress: {chartData?.data.inProgress || 0}
//                     </span>
//                   </div>
//                   <span className="text-gray-500">
//                     {percentages.inProgress?.toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between text-sm">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 rounded-full bg-red-500"></div>
//                     <span className="text-gray-700">
//                       Pending: {chartData?.data.pending || 0}
//                     </span>
//                   </div>
//                   <span className="text-gray-500">
//                     {percentages.pending?.toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between text-sm">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
//                     <span className="text-gray-700">
//                       Active: {chartData?.data.active || 0}
//                     </span>
//                   </div>
//                   <span className="text-gray-500">
//                     {percentages.active?.toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between text-sm">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 rounded-full bg-green-500"></div>
//                     <span className="text-gray-700">
//                       Completed: {chartData?.data.completed || 0}
//                     </span>
//                   </div>
//                   <span className="text-gray-500">
//                     {percentages.completed?.toFixed(1)}%
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* AI Suggested Actions */}
//           <div className="bg-white rounded-lg shadow-sm p-6">
//             <div className="flex items-center justify-between mb-2">
//               <h2 className="text-lg font-semibold text-gray-800">
//                 AI Suggested Actions
//               </h2>
//               <Link
//                 to="/vet-dashboard/animals"
//                 className="text-sm text-blue-600 hover:text-blue-700 font-medium"
//               >
//                 View All
//               </Link>
//             </div>
//             <p className="text-sm text-gray-500 mb-6">
//               Smart Insights to Enhance Operations
//             </p>

//             <div className="space-y-4">
//               {activities.map((activity) => (
//                 <div
//                   key={activity.id}
//                   className="flex items-start gap-3 pb-4 border-[#E5E7EB] border p-4 rounded-2xl"
//                 >
//                   <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center shrink-0">
//                     <Dog className="w-5 h-5 text-white" />
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-start justify-between gap-2 mb-1">
//                       <div>
//                         <span className="font-semibold text-gray-800">
//                           {activity.name}
//                         </span>
//                         <span className="text-gray-500">
//                           {" "}
//                           - {activity.breed}
//                         </span>
//                       </div>
//                       <span
//                         className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap ${getStatusColor(
//                           activity.status
//                         )}`}
//                       >
//                         {getStatusText(activity.status)}
//                       </span>
//                     </div>
//                     <p className="text-sm text-gray-500">
//                       {activity.description}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Certification Overview */}
//           <div className="bg-white rounded-lg shadow-sm p-6">
//             <h2 className="text-lg font-semibold text-gray-800 mb-2">
//               Certification Overview
//             </h2>
//             <p className="text-sm text-gray-500 mb-6">
//               Summary of certification status
//             </p>

//             <div className="space-y-6">
//               {/* Pending Certifications Progress */}
//               <div>
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-sm font-medium text-gray-700">
//                     Pending Certifications
//                   </span>
//                   <span className="text-sm font-semibold text-gray-800">
//                     {statsData?.data.pendingCertificates.pending || 0}
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div
//                     className="bg-red-500 h-2 rounded-full"
//                     style={{
//                       width: `${
//                         statsData?.data.pendingCertificates.total
//                           ? (statsData.data.pendingCertificates.pending /
//                               statsData.data.pendingCertificates.total) *
//                             100
//                           : 0
//                       }%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>

//               {/* Transport Request Progress */}
//               <div>
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-sm font-medium text-gray-700">
//                     Approved Transport Requests
//                   </span>
//                   <span className="text-sm font-semibold text-gray-800">
//                     {statsData?.data.transportRequest.approved || 0}
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div
//                     className="bg-green-500 h-2 rounded-full"
//                     style={{
//                       width: `${
//                         statsData?.data.transportRequest.total
//                           ? (statsData.data.transportRequest.approved /
//                               statsData.data.transportRequest.total) *
//                             100
//                           : 0
//                       }%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>

//               {/* Stats Grid */}
//               <div className="pt-4 space-y-3">
//                 <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
//                   <span className="text-sm text-gray-600">
//                     Total Animals Requiring Visit
//                   </span>
//                   <span className="text-lg font-semibold text-[#2E6FF3]">
//                     {statsData?.data.animalRequiringVetVisit.total || 0}
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
//                   <span className="text-sm text-gray-600">
//                     Completed Transports
//                   </span>
//                   <span className="text-lg font-semibold text-[#2E6FF3]">
//                     {statsData?.data.transportRequest.completed || 0}
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
//                   <span className="text-sm text-gray-600">
//                     Health Certificates Issued
//                   </span>
//                   <span className="text-lg font-semibold text-[#2E6FF3]">
//                     {statsData?.data.healthCertificates.total || 0}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TransportDashboard;

// import React from "react";
// import { Route, AlertCircle } from "lucide-react";

// // --- INTERFACE Definitions (Unchanged) ---
// interface StatusItem {
//   label: string;
//   count: number;
//   color: string;
//   percentage: number;
// }

// interface ActionItem {
//   id: string;
//   title: string;
//   description: string;
//   priority: "High" | "Medium" | "Low";
//   icon: React.ReactNode;
// }

// // ------------------------------------------

// const TransportDashboard: React.FC = () => {
//   const statusData: StatusItem[] = [
//     { label: "In Transit", count: 15, color: "#1E40AF", percentage: 15 },
//     { label: "Pending", count: 8, color: "#DC2626", percentage: 8 },
//     { label: "Active", count: 24, color: "#F59E0B", percentage: 24 },
//     { label: "Completed", count: 156, color: "#16A34A", percentage: 156 },
//   ];

//   const totalRequests = statusData.reduce((sum, item) => sum + item.count, 0);

//   const aiActions: ActionItem[] = [
//     {
//       id: "1",
//       title: "Route Optimization",
//       description: "Combine TR-002 and TR-003 to save 45 minutes",
//       priority: "High",
//       icon: <Route className="w-5 h-5 text-white" />,
//     },
//     {
//       id: "2",
//       title: "Capacity Alert",
//       description: "Shelter at 85% capacity - prioritize outgoing transfers",
//       priority: "High",
//       icon: <AlertCircle className="w-5 h-5 text-white" />,
//     },
//     {
//       id: "3",
//       title: "Capacity Alert",
//       description: "Shelter at 85% capacity - prioritize outgoing transfers",
//       priority: "Medium",
//       icon: <AlertCircle className="w-5 h-5 text-white" />,
//     },
//   ];

//   const getPriorityColor = (priority: string) => {
//     switch (priority) {
//       case "High":
//         return "bg-red-500";
//       case "Medium":
//         return "bg-yellow-500";
//       case "Low":
//         return "bg-green-500";
//       default:
//         return "bg-gray-500";
//     }
//   };

//   const calculateStrokeDasharray = (count: number) => {
//     // Renamed parameter to count for clarity
//     const circumference = 2 * Math.PI * 90;
//     return `${(count / totalRequests) * circumference} ${circumference}`;
//   };

//   return (
//     <div className="h-[552px] bg-gray-50 ">
//       <div className="flex flex-wrap lg:flex-row gap-5">
//         {/* Trip Status Overview */}
//         {/* w-full for small screens, lg:w-1/3 to take up approx 1/3 of the space on large screens */}
//         <div className="w-full lg:w-[calc(32.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-900 mb-1">
//             Trip Status Overview
//           </h2>
//           <p className="text-sm text-gray-500 mb-6">
//             Distribution of all transport requests
//           </p>

//           <div className="flex flex-col md:flex-row lg:flex-col items-center gap-8">
//             {/* Donut Chart */}
//             <div className="relative w-64 h-64">
//               <svg
//                 className="transform -rotate-90 w-full h-full"
//                 viewBox="0 0 200 200"
//               >
//                 {statusData.map((item, index) => {
//                   const circumference = 2 * Math.PI * 90;
//                   const offset = statusData
//                     .slice(0, index)
//                     .reduce(
//                       (sum, item) =>
//                         sum + (item.count / totalRequests) * circumference,
//                       0
//                     );

//                   return (
//                     <circle
//                       key={item.label}
//                       cx="100"
//                       cy="100"
//                       r="90"
//                       fill="none"
//                       stroke={item.color}
//                       strokeWidth="20"
//                       strokeDasharray={calculateStrokeDasharray(item.count)}
//                       strokeDashoffset={-offset}
//                       className="transition-all duration-300"
//                     />
//                   );
//                 })}
//               </svg>
//               <div className="absolute inset-0 flex flex-col items-center justify-center">
//                 <span className="text-4xl font-bold text-gray-900">34%</span>
//                 <span className="text-sm text-gray-600">Transport Request</span>
//               </div>
//             </div>

//             {/* Legend */}
//             <div className="space-y-3 w-full md:w-auto">
//               {statusData.map((item) => (
//                 <div key={item.label} className="flex items-center gap-3">
//                   <div
//                     className="w-4 h-4 rounded"
//                     style={{ backgroundColor: item.color }}
//                   />
//                   <span className="text-sm text-gray-700 flex-1">
//                     {item.label}:{" "}
//                     <span className="font-semibold">{item.count}</span>
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* AI Suggested Actions */}
//         {/* w-full for small screens, lg:w-1/3 to take up approx 1/3 of the space on large screens */}
//         <div className="w-full lg:w-[calc(33.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-900 mb-1">
//             AI Suggested Actions
//           </h2>
//           <p className="text-sm text-gray-500 mb-6">
//             Smart recommendations to optimize operations
//           </p>

//           <div className="space-y-3">
//             {aiActions.map((action) => (
//               <div
//                 key={action.id}
//                 className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
//               >
//                 <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
//                   {action.icon}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center gap-2 mb-1">
//                     <h3 className="font-semibold text-gray-900 text-sm">
//                       {action.title}
//                     </h3>
//                     <span
//                       className={`${getPriorityColor(
//                         action.priority
//                       )} text-white text-xs px-2 py-0.5 rounded font-medium`}
//                     >
//                       {action.priority}
//                     </span>
//                   </div>
//                   <p className="text-sm text-gray-600">{action.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Shelter Capacity */}
//         {/* w-full for small screens, lg:w-1/3 to take up approx 1/3 of the space on large screens */}
//         <div className="w-full lg:w-[calc(33.33%-12px)] bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-900 mb-1">
//             Shelter Capacity
//           </h2>
//           <p className="text-sm text-gray-500 mb-6">
//             Animals in transit vs capacity
//           </p>

//           <div className="space-y-6">
//             {/* Current Occupancy */}
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm font-medium text-gray-700">
//                   Current Occupancy
//                 </span>
//                 <span className="text-sm font-bold text-gray-900">85%</span>
//               </div>
//               <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-blue-600 rounded-full"
//                   style={{ width: "85%" }}
//                 />
//               </div>
//             </div>

//             {/* Animals in Transit */}
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm font-medium text-gray-700">
//                   Animals in Transit
//                 </span>
//                 <span className="text-sm font-bold text-gray-900">24</span>
//               </div>
//               <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-green-600 rounded-full"
//                   style={{ width: "20%" }}
//                 />
//               </div>
//             </div>

//             {/* Capacity Info Grid */}
//             <div className="pt-4 border-t border-gray-200 space-y-3">
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-600">Total Capacity</span>
//                 <span className="text-sm font-semibold text-blue-600">120</span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-600">Available Space</span>
//                 <span className="text-sm font-semibold text-blue-600">18</span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-600">Incoming</span>
//                 <span className="text-sm font-semibold text-green-600">
//                   +12
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-600">Outgoing</span>
//                 <span className="text-sm font-semibold text-red-600">-24</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TransportDashboard;
