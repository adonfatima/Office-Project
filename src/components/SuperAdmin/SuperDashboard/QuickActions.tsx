import React from "react";
import cd1 from "@/assets/cd1.png";
import cd2 from "@/assets/cd2.png";
import cd3 from "@/assets/cd3.png";

import { Link } from "react-router-dom";

interface QuickActionProps {
  title: string;
  description: string;
  icon: string;
  bgColor?: string;
  to: string;
}

const QuickActionCard: React.FC<QuickActionProps> = ({
  title,
  description,
  icon,
  bgColor = "bg-white",
  to,
}) => {
  return (
    <Link to={to}>
      <div
        className={`flex items-center gap-4 p-4 rounded-lg shadow-md hover:shadow-lg hover:bg-gray-50 cursor-pointer transition ${bgColor}`}
      >
        <div className="w-12 h-12 shrink-0">
          <img
            src={icon}
            alt={title}
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
    </Link>
  );
};

const QuickActions: React.FC = () => {
  return (
    <div className="w-full border-2 rounded-2xl border-[#F2F2F2] p-4">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <QuickActionCard
          title="Pending Approvals"
          description="Approve or reject pending applications."
          icon={cd1}
          to="/superadmin-dashboard/manage-shelter"
        />
        <QuickActionCard
          title="Manage Team"
          description="Add or remove admins"
          icon={cd2}
          to="/superadmin-dashboard/super-settings"
        />
        <QuickActionCard
          title="Process Payouts"
          description="Trigger payout processing."
          icon={cd3}
          to="/superadmin-dashboard/payment-management"
        />
      </div>
    </div>
  );
};

export default QuickActions;
