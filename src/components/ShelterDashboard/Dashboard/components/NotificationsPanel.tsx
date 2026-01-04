/* eslint-disable @typescript-eslint/no-explicit-any */
import type React from "react";
import { useState } from "react";
import {
  Bell,
  CheckCircle,
  UserPlus,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { useGetNotificationsQuery } from "@/redux/features/shelter/selnotificationApi";

// Props for API configuration
interface NotificationsPanelProps {
  apiUrl?: string;
  authToken?: string;
  limit?: number;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({
  apiUrl,
  authToken,
  limit = 50,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "unread">("all");

  // Use the Redux RTK Query hooks
  const {
    data: notificationsData,
    isLoading: loading,
    error: fetchError,
    refetch: refetchNotifications,
  } = useGetNotificationsQuery(
    {
      limit,
      read: selectedFilter === "unread" ? false : undefined,
    },
    {
      skip: !!apiUrl || !!authToken, // Skip if using custom API
    }
  );

  const notifications = notificationsData?.data || [];
  const unreadCount = notifications.filter((n) => !n.read).length;
  const error = fetchError ? "Failed to load notifications" : null;

  // For custom API usage (when apiUrl or authToken is provided)
  const fetchCustomNotifications = async () => {
    try {
      const response = await fetch(`${apiUrl}?page=1&limit=${limit}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch notifications");
      }

      const data = await response.json();
      return data.data || [];
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
      return [];
    }
  };

  const getNotificationIcon = (notification: any) => {
    const { meta } = notification;

    // Shelter approval
    if (meta.recordType === "Shelter" && meta.others?.approved) {
      return <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />;
    }

    // Team member
    if (meta.recordType === "User") {
      return <UserPlus className="w-4 h-4 sm:w-5 sm:h-5 text-white" />;
    }
    console.log(fetchCustomNotifications);
    // Default
    return <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-white" />;
  };

  const getNotificationColor = (notification: any) => {
    const { meta } = notification;

    if (meta.others?.approved) return "bg-green-500";
    if (meta.recordType === "User") return "bg-blue-500";
    if (meta.recordType === "Shelter") return "bg-purple-500";
    if (meta.performedBy === "ADMIN") return "bg-orange-500";

    return "bg-gray-500";
  };

  const getPerformedByBadge = (performedBy: string) => {
    const colors: Record<string, string> = {
      ADMIN: "bg-orange-100 text-orange-700",
      SYSTEM: "bg-blue-100 text-blue-700",
      USER: "bg-gray-100 text-gray-700",
    };

    return colors[performedBy] || "bg-gray-100 text-gray-700";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  };

  const filteredNotifications =
    selectedFilter === "unread"
      ? notifications.filter((n) => !n.read)
      : notifications;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4">
          <div className="flex-1">
            <h2 className="text-base sm:text-[17px] font-semibold text-gray-900 mb-1 leading-tight">
              Notifications
            </h2>
            <p className="text-xs sm:text-[13px] text-gray-500 leading-tight">
              Stay updated with latest activities
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => refetchNotifications()}
              disabled={loading}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition disabled:opacity-50"
              title="Refresh"
            >
              <RefreshCw
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedFilter("all")}
            className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-[13px] font-medium transition ${
              selectedFilter === "all"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setSelectedFilter("unread")}
            className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-[13px] font-medium transition relative ${
              selectedFilter === "unread"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Unread
            {unreadCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 bg-blue-600 text-white rounded-full text-[10px] font-bold">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-[400px] sm:max-h-[500px] md:max-h-[600px] overflow-y-auto">
        {loading ? (
          <div className="p-8 sm:p-12 text-center">
            <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 border-b-2 border-blue-600 mx-auto mb-2 sm:mb-3"></div>
            <p className="text-xs sm:text-sm text-gray-500">
              Loading notifications...
            </p>
          </div>
        ) : error ? (
          <div className="p-8 sm:p-12 text-center">
            <AlertCircle className="w-10 h-10 sm:w-12 sm:h-12 text-red-500 mx-auto mb-2 sm:mb-3" />
            <p className="text-xs sm:text-sm text-red-600 mb-2 sm:mb-3">
              {error}
            </p>
            <button
              onClick={() => refetchNotifications()}
              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm hover:bg-blue-700 transition"
            >
              Retry
            </button>
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="p-8 sm:p-12 text-center">
            <Bell className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-2 sm:mb-3" />
            <p className="text-xs sm:text-sm font-medium text-gray-900 mb-1">
              {selectedFilter === "unread"
                ? "No unread notifications"
                : "No notifications yet"}
            </p>
            <p className="text-[10px] sm:text-xs text-gray-500">
              {selectedFilter === "unread"
                ? "You're all caught up!"
                : "New notifications will appear here"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-3 sm:p-4 transition-colors ${
                  !notification.read
                    ? "bg-blue-50/40 hover:bg-blue-50/60"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-start gap-2 sm:gap-3">
                  {/* Icon */}
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg ${getNotificationColor(
                      notification
                    )} flex items-center justify-center flex-shrink-0 shadow-sm`}
                  >
                    {getNotificationIcon(notification)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 sm:gap-3 mb-1">
                      <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-xs sm:text-[14px] leading-tight truncate">
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                        )}
                      </div>
                      <span
                        className={`px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-semibold uppercase whitespace-nowrap flex-shrink-0 ${getPerformedByBadge(
                          notification.meta.performedBy
                        )}`}
                      >
                        {notification.meta.performedBy}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-[12px] text-gray-600 leading-relaxed mb-2 line-clamp-2 sm:line-clamp-none">
                      {notification.message}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-gray-500">
                        <span>{formatDate(notification.createdAt)}</span>
                        {notification.meta.recordType && (
                          <>
                            <span className="hidden sm:inline">•</span>
                            <span className="px-1.5 sm:px-2 py-0.5 bg-gray-100 rounded text-[9px] sm:text-[10px]">
                              {notification.meta.recordType}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {!loading && !error && notifications.length > 0 && (
        <div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-0 text-[11px] sm:text-[12px]">
            <span className="text-gray-600">
              Showing {filteredNotifications.length} of {notifications.length}{" "}
              notifications
            </span>
            {unreadCount > 0 && (
              <span className="text-blue-600 font-medium">
                {unreadCount} unread
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsPanel;
