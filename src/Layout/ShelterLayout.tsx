import React from "react";
import ShalterSidebar from "@/components/ShelterDashboard/Shared/ShalterSidebar";
import BaseDashboardLayout from "./BaseDashboardLayout";

const ShelterLayout: React.FC = () => {
  return <BaseDashboardLayout Sidebar={ShalterSidebar} />;
};

export default ShelterLayout;
