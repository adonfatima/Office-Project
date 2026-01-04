import { FaArrowUp } from "react-icons/fa";
import Patients from "@/assets/Dashboard (1).png";
import Doctors from "@/assets/Dashboard (2).png";
import Bookings from "@/assets/Dashboard (3).png";
import Rating from "@/assets/Dashboard (4).png";
import Revenue from "@/assets/Dashboard (5).png";
import { useGetDriverStatsQuery } from "@/redux/features/driver/driverApi";
import { Skeleton } from "@/components/ui/skeleton";

const DriverDashboardCard = () => {
  const { data: statsData, isLoading } = useGetDriverStatsQuery();

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 w-full">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="w-full h-56 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const stats = statsData?.data;

  const statusData = [
    {
      title: stats?.todaysTrips?.label || "Today's Trips",
      amount: stats?.todaysTrips?.total?.toString() || "0",
      change: "0",
      unit: "Today",
      icon: Patients,
      hideChange: true,
    },
    {
      title: stats?.totalTrips?.label || "Total Trips",
      amount: stats?.totalTrips?.total?.toString() || "0",
      change: stats?.totalTrips?.moreThanLastMonth || "0",
      unit: "vs last month",
      icon: Doctors,
    },
    {
      title: stats?.completedTrips?.label || "Completed Trips",
      amount: stats?.completedTrips?.total?.toString() || "0",
      change: stats?.completedTrips?.moreThanLastMonth || "0",
      unit: "vs last month",
      icon: Bookings,
    },
    {
      title: stats?.totalAnimalRescued?.label || "Total Animals Rescued",
      amount: stats?.totalAnimalRescued?.total?.toString() || "0",
      change: stats?.totalAnimalRescued?.moreThanLastMonth || "0",
      unit: "vs last month",
      icon: Rating,
    },
    {
      title: stats?.totalEarning?.label || "Total Earning",
      amount: `$${stats?.totalEarning?.total || 0}`,
      change: stats?.totalEarning?.moreThanLastMonth || "0",
      unit: "vs last month",
      icon: Revenue,
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 w-full">
        {statusData.map((single) => {
          const isNegative = single.change.startsWith("-");
          const changeValue = single.change.replace("-", "");
          const changeColor = isNegative ? "#E35A5F" : "#12CC1E";

          return (
            <div
              key={single.title}
              className="w-full h-56 p-6 bg-white rounded-2xl flex flex-col justify-between border border-[#CED4DA] space-y-4 transition-all hover:shadow"
            >
              {/* Top Section */}
              <div className="space-y-2">
                <div className=" border border-[#F6F4F2] w-12 h-12 rounded-xl  flex items-center justify-center">
                  <img src={single.icon} alt={single.title} className=" " />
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

                {!single.hideChange && (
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
                          {isNegative ? "" : "+"}
                          {changeValue}
                        </span>
                      </>
                    )}

                    <span className="text-gray-500 ml-1">{single.unit}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DriverDashboardCard;
