import React from "react";
import {
  LogOut,
  Settings,
  User as UserIcon,
  ChevronDown,
  LayoutDashboard,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
import { logOut, useCurrentUser } from "@/redux/features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";

const UserProfileDropdown: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(useCurrentUser);

  const handleLogout = () => {
    dispatch(logOut());
    navigate("/login");
  };

  const getUserRoleLabel = (role?: string) => {
    if (!role) return "User";
    return (
      role.charAt(0).toUpperCase() +
      role.slice(1).toLowerCase().replace(/_/g, " ")
    );
  };

  const getDashboardLink = () => {
    const role = user?.role?.toUpperCase();
    if (role === "SHELTER_ADMIN" || role === "MANAGER")
      return "/shelter-dashboard";
    if (role === "VETERINARIAN") return "/vet-dashboard";
    if (role === "DRIVER") return "/driver-dashboard";
    if (role === "ADMIN" || role === "SUPER_ADMIN")
      return "/superadmin-dashboard";
    return "/";
  };

  const getSettingsLink = () => {
    const role = user?.role?.toUpperCase();
    if (role === "SHELTER_ADMIN" || role === "MANAGER")
      return "/shelter-dashboard/settings";
    if (role === "VETERINARIAN") return "/vet-dashboard/vet-setting";
    if (role === "DRIVER") return "/driver-dashboard/settings";
    if (role === "ADMIN" || role === "SUPER_ADMIN")
      return "/superadmin-dashboard/super-settings";
    return "/";
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-3 p-1.5 px-3 rounded-xl cursor-pointer hover:bg-gray-100 transition-all border border-transparent hover:border-gray-200 group">
          <Avatar className="h-10 w-10 border-2 border-white shadow-sm group-hover:shadow-md transition-all">
            <AvatarImage
              src={user?.profilePictureUrl || undefined}
              alt={user?.name || "User"}
            />
            <AvatarFallback className="bg-blue-100 text-blue-700 font-bold">
              {user?.name?.charAt(0).toUpperCase() || <UserIcon size={18} />}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block text-left">
            <h2 className="text-sm font-semibold text-gray-900 leading-tight">
              {user?.name || "User"}
            </h2>
            <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">
              {getUserRoleLabel(user?.role)}
            </p>
          </div>
          <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-56 bg-white shadow-xl rounded-2xl border border-gray-100 p-1.5 animate-in fade-in zoom-in duration-200"
      >
        <DropdownMenuLabel className="px-3 py-2">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900">
              {user?.name}
            </span>
            <span className="text-[11px] text-gray-500 truncate">
              {user?.email}
            </span>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-gray-100 my-1" />

        <Link to={getDashboardLink()}>
          <DropdownMenuItem className="flex items-center gap-2.5 px-3 py-2.5 cursor-pointer rounded-xl text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700 transition-all">
            <LayoutDashboard size={18} className="opacity-70" />
            Dashboard
          </DropdownMenuItem>
        </Link>

        <Link to={getSettingsLink()}>
          <DropdownMenuItem className="flex items-center gap-2.5 px-3 py-2.5 cursor-pointer rounded-xl text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700 transition-all">
            <Settings size={18} className="opacity-70" />
            Settings
          </DropdownMenuItem>
        </Link>

        <DropdownMenuSeparator className="bg-gray-100 my-1" />

        <DropdownMenuItem
          onClick={handleLogout}
          className="flex items-center gap-2.5 px-3 py-2.5 cursor-pointer rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 focus:bg-red-50 focus:text-red-700 transition-all"
        >
          <LogOut size={18} className="opacity-70" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserProfileDropdown;
