import { X, BellOff, Loader2 } from "lucide-react";
import {
  useGetNotificationsQuery,
  useMarkAllAsReadMutation,
} from "@/redux/features/notification/notificationApi";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

interface NotificationPanelProps {
  onClose: () => void;
}

export default function NotificationPanel({ onClose }: NotificationPanelProps) {
  const {
    data: response,
    isLoading,
    isError,
  } = useGetNotificationsQuery({ page: 1, limit: 10 });
  // const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead, { isLoading: isMarkingAllLoading }] =
    useMarkAllAsReadMutation();

  const notifications = response?.data || [];
  const unreadNotifications = notifications.filter((n) => !n.read);

  // const handleMarkAsRead = async (id: string, e: React.MouseEvent) => {
  //   e.stopPropagation();
  //   try {
  //     await markAsRead(id).unwrap();
  //   } catch (error) {
  //     console.error("Failed to mark notification as read", error);
  //   }
  // };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch (error) {
      console.error("Failed to mark all notifications as read", error);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 h-64 bg-white">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="mt-2 text-sm text-gray-500">Loading notifications...</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white shadow-xl border border-gray-100 flex flex-col max-h-[500px]">
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 p-4">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-base font-bold text-gray-900">Notifications</h2>
          <div className="flex items-center gap-2">
            {unreadNotifications.length > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                disabled={isMarkingAllLoading}
                className="text-[11px] font-bold text-blue-600 hover:text-blue-700 disabled:opacity-50 cursor-pointer"
              >
                {isMarkingAllLoading ? "Marking..." : "Mark all as read"}
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
        {!isError && (
          <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">
            You have {unreadNotifications.length} unread messages
          </p>
        )}
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
        {isError ? (
          <div className="p-8 text-center">
            <p className="text-sm text-red-500">Failed to load notifications</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="bg-gray-50 p-3 rounded-full mb-3">
              <BellOff className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-sm font-medium text-gray-900">
              No notifications yet
            </p>
            <p className="text-xs text-gray-500 mt-1">
              We'll notify you when something happens
            </p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={cn(
                "group relative p-4 transition-all hover:bg-gray-50 cursor-pointer border-l-2",
                notif.read
                  ? "border-transparent"
                  : "border-blue-600 bg-blue-50/30"
              )}
            >
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm leading-tight mb-1",
                      notif.read
                        ? "text-gray-700 font-medium"
                        : "text-gray-900 font-bold"
                    )}
                  >
                    {notif.title}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2 leading-relaxed">
                    {notif.message}
                  </p>
                  <span className="text-[10px] text-gray-400 font-medium">
                    {formatDate(notif.createdAt)}
                  </span>
                </div>

                {/* <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {!notif.read && (
                    <button
                      onClick={(e) => handleMarkAsRead(notif.id, e)}
                      className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Mark as read"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                </div> */}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
