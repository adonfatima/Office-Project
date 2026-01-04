import { FaArrowUp } from "react-icons/fa";
import Patients from "@/assets/Dashboard (1).png";
import Doctors from "@/assets/Dashboard (2).png";
import Bookings from "@/assets/Dashboard (3).png";
import Rating from "@/assets/Dashboard (4).png";
import Revenue from "@/assets/Dashboard (5).png";
import { useGetAdminStatsQuery } from "@/redux/features/adminCard/adminCardApi";

const AdminCard = () => {
  const { data: adminStats, isLoading, error } = useGetAdminStatsQuery();

  // Transform API data to match your exact UI structure
  const getStatusData = () => {
    // Show loading state with placeholder data
    if (isLoading) {
      return [
        {
          title: "Active Trips",
          amount: "120",
          change: "12.5",
          unit: "vs last month",
          icon: Patients,
        },
        {
          title: "Pending Requests",
          amount: "10",
          change: "-8.2",
          unit: "vs last month",
          icon: Doctors,
        },
        {
          title: "Total Rescued Animal",
          amount: "150",
          change: "3.1",
          unit: "vs last month",
          icon: Rating,
        },
        {
          title: "Completed Trips",
          amount: "200",
          change: "18.7",
          unit: "vs last month",
          icon: Bookings,
        },
        {
          title: "Driver Available",
          amount: "12",
          change: "24.3",
          unit: "vs last month",
          icon: Revenue,
        },
      ];
    }

    // Show error or fallback data
    if (error || !adminStats?.data) {
      return [
        {
          title: "Active Trips",
          amount: "0",
          change: "0.0",
          unit: "vs last month",
          icon: Patients,
        },
        {
          title: "Pending Requests",
          amount: "0",
          change: "0.0",
          unit: "vs last month",
          icon: Doctors,
        },
        {
          title: "Total Rescued Animal",
          amount: "0",
          change: "0.0",
          unit: "vs last month",
          icon: Rating,
        },
        {
          title: "Completed Trips",
          amount: "0",
          change: "0.0",
          unit: "vs last month",
          icon: Bookings,
        },
        {
          title: "Driver Available",
          amount: "0",
          change: "0.0",
          unit: "vs last month",
          icon: Revenue,
        },
      ];
    }

    const { data } = adminStats;
    
    // Map API data to your exact UI structure
    return [
      {
        title: "Active Trips",
        amount: data.activeTrips.total.toString(),
        change: data.activeTrips.moreThanLastMonth.replace('%', ''),
        unit: "vs last month",
        icon: Patients,
      },
      {
        // Using Total Shelter data for Pending Requests card
        title: "Total Shelters",
        amount: data.totalShelter.total.toString(),
        change: data.totalShelter.moreThanLastMonth.replace('%', ''),
        unit: "vs last month",
        icon: Doctors,
      },
      {
        title: "Total Animals Rescued",
        amount: data.totalAnimalRescued.total.toString(),
        change: data.totalAnimalRescued.moreThanLastMonth.replace('%', ''),
        unit: "vs last month",
        icon: Rating,
      },
      {
        title: "Completed Trips",
        amount: data.completedTrips.total.toString(),
        change: data.completedTrips.moreThanLastMonth.replace('%', ''),
        unit: "vs last month",
        icon: Bookings,
      },
      {
        title: "Drivers Available",
        amount: data.totalDriver.total.toString(),
        change: data.totalDriver.moreThanLastMonth.replace('%', ''),
        unit: "vs last month",
        icon: Revenue,
      },
    ];
  };

  const statusData = getStatusData();

  // Show subtle loading animation without changing layout
  if (isLoading) {
    return (
      <div className="w-full ">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 w-full ">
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
                    <img 
                      src={single.icon} 
                      alt={single.title} 
                      className="opacity-70 animate-pulse" 
                    />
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
                  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black animate-pulse">
                    {single.amount}
                  </h2>

                  <div className="flex items-center gap-1 text-sm">
                    {single.change && (
                      <>
                        <FaArrowUp
                          className="transition-transform animate-pulse"
                          style={{
                            color: changeColor,
                            transform: isNegative ? "rotate(180deg)" : "none",
                          }}
                        />
                        <span 
                          className="animate-pulse" 
                          style={{ color: changeColor }}
                        >
                          {isNegative ? "-" : "+"}
                          {changeValue}%
                        </span>
                      </>
                    )}

                    <span className="text-gray-500 ml-1 animate-pulse">
                      {single.unit}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full ">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 w-full ">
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

export default AdminCard;
