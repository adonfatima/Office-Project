import React, { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import DashboardNavbar from "@/components/Shared/DashboardNavbar";

interface BaseDashboardLayoutProps {
  Sidebar: React.ComponentType<{
    onItemClick?: () => void;
  }>;
  sidebarWidth?: string;
}

const BaseDashboardLayout: React.FC<BaseDashboardLayoutProps> = ({
  Sidebar,
  sidebarWidth = "w-72",
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Reset mobile menu on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          "hidden lg:flex flex-col fixed inset-y-0 z-30 bg-white border-r border-[#E5E7EB]  transition-all duration-300",
          sidebarWidth
        )}
      >
        <Sidebar />
      </aside>

      {/* Main Container */}
      <div
        className={cn(
          "flex flex-col flex-1 min-w-0 transition-all duration-300",
          "lg:ml-72"
        )}
      >
        {/* Navbar */}
        <div
          className={cn(
            "fixed top-0 left-0 right-0 z-20 transition-all duration-300",
            "lg:left-72"
          )}
        >
          <DashboardNavbar
            onMobileMenuToggle={handleMobileMenuToggle}
            isSidebarOpen={true}
          />
        </div>

        {/* Mobile Sidebar (Drawer) */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <div className="hidden" />
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 p-0 bg-white border-r border-gray-200"
          >
            <Sidebar onItemClick={() => setIsMobileMenuOpen(false)} />
          </SheetContent>
        </Sheet>

        {/* Page Content */}
        <main
          className={cn(
            "flex-1 overflow-y-auto mt-16 p-4 md:p-6 lg:p-10 text-gray-900"
          )}
        >
          <Outlet key={pathname} />
        </main>
      </div>
    </div>
  );
};

export default BaseDashboardLayout;
