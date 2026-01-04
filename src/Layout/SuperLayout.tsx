import React from "react";
import SuperSidebar from "@/components/SuperAdmin/SuperSidebar";
import BaseDashboardLayout from "./BaseDashboardLayout";

const SuperLayout: React.FC = () => {
  return <BaseDashboardLayout Sidebar={SuperSidebar} />;
};

export default SuperLayout;
