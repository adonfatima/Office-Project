// src/components/Dashboard/DashboardCard.tsx
import { FaArrowUp } from "react-icons/fa";
import Patients from "@/assets/Dashboard (1).png";
import Doctors from "@/assets/Dashboard (2).png";
import Bookings from "@/assets/Dashboard (3).png";
import Rating from "@/assets/Dashboard (4).png";
import Revenue from "@/assets/Dashboard (5).png";
import { useGetShelterStatsQuery } from "@/redux/features/driver/shelter/ShelterDashboardApi";

const DashboardCard = () => {
  const { data, isLoading, error } = useGetShelterStatsQuery();

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 w-full">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="w-full h-56 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4 animate-pulse"
            >
              <div className="space-y-2">
                <div className="border border-[#F6F4F2] w-12 h-12 rounded-xl bg-gray-200"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
              </div>
              <div className="space-y-1">
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-4 text-center text-red-600">
        Failed to load dashboard stats. Please try again.
      </div>
    );
  }

  // Map API data to cards with icons
  const statusData = [
    {
      title: data?.data.activeTrips.label || "Active Trips",
      amount: data?.data.activeTrips.total || 0,
      change: data?.data.activeTrips.moreThanLastMonth.replace("%", "") || "0",
      unit: "vs last month",
      icon: Patients,
    },
    {
      title: data?.data.totalTrips.label || "Total Trips",
      amount: data?.data.totalTrips.total || 0,
      change: data?.data.totalTrips.moreThanLastMonth.replace("%", "") || "0",
      unit: "vs last month",
      icon: Doctors,
    },
    {
      title: data?.data.totalAnimalRescued.label || "Total Animal Rescued",
      amount: data?.data.totalAnimalRescued.total || 0,
      change:
        data?.data.totalAnimalRescued.moreThanLastMonth.replace("%", "") || "0",
      unit: "vs last month",
      icon: Rating,
    },
    {
      title: data?.data.completedTrips.label || "Completed Trips",
      amount: data?.data.completedTrips.total || 0,
      change:
        data?.data.completedTrips.moreThanLastMonth.replace("%", "") || "0",
      unit: "vs last month",
      icon: Bookings,
    },
    {
      title: data?.data.driverAvailable.label || "Driver Available",
      amount: data?.data.driverAvailable.total || 0,
      change:
        data?.data.driverAvailable.moreThanLastMonth.replace("%", "") || "0",
      unit: "vs last month",
      icon: Revenue,
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 w-full">
        {statusData.map((single) => {
          const isNegative = single.change.startsWith("-");
          const changeValue = single.change.replace("-", "");
          const changeColor = isNegative ? "#E35A5F" : "#12CC1E";

          return (
            <div
              key={single.title}
              className="w-full h-56 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4 transition-all hover:shadow-md"
            >
              {/* Top Section */}
              <div className="space-y-2">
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

export default DashboardCard;
