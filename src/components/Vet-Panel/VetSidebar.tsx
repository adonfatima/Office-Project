import logo from "@/assets/shelter/icon/logo.svg";
import { Badge } from "@/components/ui/badge";
import {
  BookHeart,
  Calendar,
  ChevronDown,
  ClipboardPlus,
  MessageSquareText,
  PieChart,
  Settings,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ReactNode, useState } from "react";

import { FiLogOut } from "react-icons/fi";
import { logOut, useCurrentUser } from "@/redux/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
import DynamicAvatar from "@/components/Shared/DynamicAvatar";

// Types
export interface SidebarItem {
  icon: ReactNode;
  label: string;
  href?: string;
  badge?: string;
  children?: { label: string; href: string }[];
}

export interface SidebarProps {
  items?: SidebarItem[];
  onItemClick?: () => void;
}

// Sidebar Items
const defaultSidebarItems: SidebarItem[] = [
  {
    icon: <PieChart className="size-6" />,
    label: "Dashboard",
    href: "/vet-dashboard/dashboard",
  },
  {
    icon: <BookHeart className="size-6" />,
    label: "Animal Certificate",
    href: "/vet-dashboard/animal",
  },
  {
    icon: <Calendar className="size-6" />,
    label: "Vet Appointments",
    href: "/vet-dashboard/appointment",
  },
  {
    icon: <ClipboardPlus className="size-6" />,
    label: "Health Reports",
    href: "/vet-dashboard/health",
  },
  {
    icon: <MessageSquareText className="size-6" />,
    label: "Messages",
    href: "/vet-dashboard/message",
  },
  {
    icon: <Settings className="size-6" />,
    label: "Setting",
    href: "/vet-dashboard/vet-setting",
  },
];

const VetSidebar: React.FC<SidebarProps> = ({
  items = defaultSidebarItems,
  onItemClick,
}) => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(useCurrentUser);

  const toggleMenu = (label: string) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  // Logout
  const handleLogout = () => {
    dispatch(logOut());
    navigate("/login");
  };

  // FIXED ICON RENDER

  return (
    <div className="flex flex-col h-full bg-[#FFFFFF]">
      {/* Logo */}
      <Link to="/vet-dashboard/dashboard">
        <div className="flex items-center border-b border-gray-200 mt-1 p-2">
          <div className="shrink-0 w-12 h-12 mr-3">
            <img
              src={logo}
              alt="Wardier Medical Clinic Logo"
              className="object-contain w-full h-full"
            />
          </div>
          <div>
            <p className="text-base text-[#000000] font-bold">Rescue Transit</p>
          </div>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 p-2 md:p-4">
        <div className="space-y-4 md:space-y-6">
          {items.map((item) => {
            const isActive =
              location.pathname === item.href ||
              item.children?.some((child) => location.pathname === child.href);

            const isOpen = openMenu === item.label;

            return (
              <div key={item.label}>
                {/* Link Without Children */}
                {item.href && !item.children ? (
                  <Link
                    to={item.href}
                    onClick={onItemClick}
                    className={`group flex items-center justify-between w-full px-3 py-2 text-sm font-normal transition-all duration-300 ease-in-out rounded-xl ${
                      isActive
                        ? "text-white bg-[#2E6FF3] shadow-md"
                        : "text-[#343A40] hover:text-white hover:bg-[#2E6FF3]"
                    }`}
                  >
                    <div className="flex items-center space-x-2 md:text-lg">
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                  </Link>
                ) : (
                  // Dropdown Parent Button
                  <button
                    onClick={() => toggleMenu(item.label)}
                    className={`group flex items-center justify-between w-full px-3 py-2 text-sm font-normal transition-all duration-300 ease-in-out rounded-xl cursor-pointer ${
                      isActive
                        ? "text-white bg-[#2E6FF3] shadow-md"
                        : "text-[#343A40] hover:text-white hover:bg-[#2E6FF3]"
                    }`}
                  >
                    <div className="flex items-center space-x-2 md:text-lg">
                      {(item.icon, item.label)}
                      <span>{item.label}</span>
                    </div>

                    {item.children && (
                      <ChevronDown
                        className={`w-4 h-4 transform transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 text-white"
                            : "text-[#343A40] group-hover:text-white"
                        }`}
                      />
                    )}

                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className="text-xs bg-[#3A5CFF]/10 text-[#3A5CFF] border border-[#3A5CFF]/30"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                )}

                {/* Dropdown Items */}
                {item.children && isOpen && (
                  <div className="ml-6 mt-2 space-y-2">
                    {item.children.map((child) => {
                      const childActive = location.pathname === child.href;

                      return (
                        <Link
                          key={child.label}
                          to={child.href}
                          onClick={onItemClick}
                          className={`group block px-3 py-2 text-sm rounded-lg transition-all ${
                            childActive
                              ? "text-white bg-[#2E6FF3]"
                              : "text-[#343A40] hover:text-white hover:bg-[#2E6FF3]"
                          }`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Help & Support */}
      <div className="p-2 flex justify-between items-center gap-5 bg-[#E9F3FF] border border-[#CED4DA] m-4 rounded-2xl">
        <div className="gap-3 flex items-center justify-baseline flex-1 min-w-0">
          <div className="shrink-0">
            <DynamicAvatar
              name={user?.name}
              role={user?.role}
              imageUrl={user?.profilePictureUrl}
              size="md"
              className="rounded-xl"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-sans font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
              {user?.name || "Vet"}
            </h2>
            <p className="text-xs text-gray-500 whitespace-nowrap overflow-hidden text-ellipsis">
              {user?.role || "Veterinarian"}
            </p>
          </div>
        </div>
        <div
          onClick={handleLogout}
          className="cursor-pointer shrink-0 p-1 hover:bg-white/50 rounded-lg transition-colors"
        >
          <FiLogOut className="text-[#005dc7] h-6 w-6" title="Logout" />
        </div>
      </div>
    </div>
  );
};

export default VetSidebar;
