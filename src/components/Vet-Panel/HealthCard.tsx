import { FaArrowUp } from "react-icons/fa";
import Patients from "@/assets/23.png";
import Doctors from "@/assets/22.png";
import Bookings from "@/assets/24.png";
import Rating from "@/assets/21.png";
import Report from "./Report";
import { useGetVetHealthReportStatsQuery } from "@/redux/features/DashboardHealth/DashboardHealthApi";

const HealthCard = () => {
  const { data: statsResponse, isLoading } = useGetVetHealthReportStatsQuery();

  // Extract data from API response
  const stats = statsResponse?.data || {
    totalCount: 0,
    approvedCount: 0,
    pendingCount: 0,
    rejectedCount: 0,
  };

  // Status data mapped from API response
  const statusData = [
    {
      title: "Total Reports",
      amount: stats?.totalCount?.toString() || "0",
      change: "",
      unit: "",
      icon: Patients,
    },
    {
      title: "Approved",
      amount: stats?.approvedCount?.toString() || "0",
      change: "",
      unit: "",
      icon: Doctors,
    },
    {
      title: "Pending",
      amount: stats?.pendingCount?.toString() || "0",
      change: "",
      unit: "",
      icon: Rating,
    },
    {
      title: "Rejected",
      amount: stats?.rejectedCount?.toString() || "0",
      change: "",
      unit: "",
      icon: Bookings,
    },
  ];

  // Skeleton loader component
  const CardSkeleton = () => (
    <div className="w-full h-56 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4 animate-pulse">
      {/* Top Section Skeleton */}
      <div className="space-y-2">
        <div className="border border-[#F6F4F2] w-12 h-12 rounded-xl bg-gray-200"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>

      {/* Bottom Section Skeleton */}
      <div className="space-y-1">
        <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>
  );

  // Render nothing if all counts are zero and not loading
  if (
    !isLoading &&
    stats?.totalCount === 0 &&
    stats?.approvedCount === 0 &&
    stats?.pendingCount === 0 &&
    stats?.rejectedCount === 0
  ) {
    return null; // No UI rendered
  }

  return (
    <div className="w-full">
      <Report />

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-5 w-full">
        {isLoading
          ? // Show skeleton loaders while loading
            Array(4)
              .fill(0)
              .map((_, index) => <CardSkeleton key={index} />)
          : // Show actual data cards
            statusData.map((single) => {
              const isNegative = single.change.startsWith("-");
              const changeValue = single.change.replace("-", "");
              const changeColor = isNegative ? "#E35A5F" : "#12CC1E";

              return (
                <div
                  key={single.title}
                  className="w-full h-56 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4 transition-all hover:shadow-md"
                >
                  {/* Top Section */}
                  <div className="space-y-2 w-[369.78448486328125px]">
                    <div className="border border-[#F6F4F2] w-12 h-12 rounded-xl flex items-center justify-center">
                      <img src={single.icon} alt={single.title} className="" />
                    </div>

                    <h1
                      className="text-lg leading-[160%] font-medium"
                      style={{ color: "#343A40" }}
                    >
                      {single.title}
                    </h1>
                  </div>

                  {/* Bottom Section */}
                  <div className="space-y-1">
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">
                      {single.amount}
                    </h2>

                    <div className="flex items-center gap-1 text-sm">
                      {single.change && (
                        <>
                          <FaArrowUp
                            className="transition-transform"
                            style={{
                              color: changeColor,
                              transform: isNegative ? "rotate(180deg)" : "none",
                            }}
                          />
                          <span style={{ color: changeColor }}>
                            {isNegative ? "-" : "+"}
                            {changeValue}%
                          </span>
                        </>
                      )}

                      <span className="text-gray-500 ml-1">{single.unit}</span>
                    </div>
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
};

export default HealthCard;
