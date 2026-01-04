// src/pages/vet/NotificationsPage.tsx
import { useState } from "react";
import { Search } from "lucide-react";
import { useMarkAllNotificationsAsReadMutation } from "@/redux/features/vetNotification/vetNotificationApi";

const VetNotificationsPage = () => {
  // const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all"); // all, unread, read
  const [searchTerm, setSearchTerm] = useState("");
  // const limit = 20;

  // const {
  //   data: notificationsData,
  //   isLoading,
  //   error,
  //   refetch,
  // } = useGetVetNotificationsQuery({ page, limit });

  // const [markAsRead] = useMarkNotificationAsReadMutation();
  const [markAllAsRead] = useMarkAllNotificationsAsReadMutation();
  // const [deleteNotification] = useDeleteNotificationMutation();

  // Filter and search logic here...

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Notifications
              </h1>
              <p className="text-gray-600">
                Manage your notifications and alerts
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => markAllAsRead()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Mark all as read
              </button>
            </div>
          </div>

          {/* Filter and Search */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search notifications..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Notifications</option>
              <option value="unread">Unread Only</option>
              <option value="read">Read Only</option>
            </select>
          </div>

          {/* Notifications List */}
          {/* Similar to the component above but with pagination */}
        </div>
      </div>
    </div>
  );
};

export default VetNotificationsPage;
