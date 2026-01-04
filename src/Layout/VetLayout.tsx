import React from "react";
import VetSidebar from "@/components/Vet-Panel/VetSidebar";
import BaseDashboardLayout from "./BaseDashboardLayout";

const VetLayout: React.FC = () => {
  return <BaseDashboardLayout Sidebar={VetSidebar} />;
};

export default VetLayout;
