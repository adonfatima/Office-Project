import React from "react";
import { useLocation } from "react-router-dom";
import { Menu, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import UserProfileDropdown from "./UserProfileDropdown";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import NotificationPanel from "@/components/Shared/NotificationPanel";
import { useGetNotificationsQuery } from "@/redux/features/notification/notificationApi";

interface DashboardNavbarProps {
  onMobileMenuToggle: () => void;
  isSidebarOpen: boolean;
}

const DashboardNavbar: React.FC<DashboardNavbarProps> = ({
  onMobileMenuToggle,
  isSidebarOpen,
}) => {
  console.log("DashboardNavbar", isSidebarOpen);
  const location = useLocation();
  const { data: notifications } = useGetNotificationsQuery({
    page: 1,
    limit: 10,
  });
  const unreadCount = notifications?.data?.filter((n) => !n.read).length || 0;

  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);

  // Get the last part of the path to use as a title
  const getPageTitle = () => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    if (pathSegments.length === 0) return "Dashboard";

    const lastSegment = pathSegments[pathSegments.length - 1];

    if (lastSegment === "shelter-dashboard") return "Dashboard";
    if (lastSegment === "driver-dashboard") return "Dashboard";
    if (lastSegment === "vet-dashboard") return "Dashboard";
    if (lastSegment === "superadmin-dashboard") return "Dashboard";

    return lastSegment
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <header className="flex items-center justify-between h-16 px-4 md:px-8 bg-white border-b border-gray-200">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden text-gray-600 cursor-pointer"
          onClick={onMobileMenuToggle}
        >
          <Menu className="w-6 h-6" />
        </Button>

        <h1 className="text-xl font-bold text-gray-900 md:ml-0">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Notification Dropdown */}
        <Popover
          open={isNotificationsOpen}
          onOpenChange={setIsNotificationsOpen}
        >
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative text-gray-600 hover:bg-gray-100 rounded-xl transition-all h-10 w-10 cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-80 md:w-96 p-0 border-none shadow-2xl rounded-2xl overflow-hidden mt-2"
          >
            <NotificationPanel onClose={() => setIsNotificationsOpen(false)} />
          </PopoverContent>
        </Popover>

        {/* Profile Dropdown */}
        <UserProfileDropdown />
      </div>
    </header>
  );
};

export default DashboardNavbar;
