import { FaArrowUp } from "react-icons/fa";
import Patients from "@/assets/Dashboard (9).png";
import Doctors from "@/assets/Dashboard (10).png";
import Bookings from "@/assets/Dashboard (12).png";
import Rating from "@/assets/Dashboard (11).png";
import Revenue from "@/assets/Dashboard (13).png";
import { useGetVetStatsQuery } from "@/redux/features/VetDashboardCard/VetDashboardCardApi";

const DashboardCard = () => {
  // Use the query hook
  const { data: vetStats, isLoading, error } = useGetVetStatsQuery();

  // Default/fallback data
  const defaultData = [
    {
      title: "Pending Certifications",
      amount: "05",
      change: "",
      unit: "8 in process for waiting",
      icon: Patients,
    },
    {
      title: "Certified for Transport",
      amount: "200",
      change: "12",
      unit: "vs last month",
      icon: Doctors,
    },
    {
      title: "Animals Requiring Vet Visit",
      amount: "7",
      change: "",
      unit: "Current in transit",
      icon: Rating,
    },
    {
      title: "Transport Requests",
      amount: "15",
      change: "",
      unit: "6 aproved 9 pending",
      icon: Bookings,
    },
    {
      title: "Health Certification Issues",
      amount: "03",
      change: "",
      unit: "Not fit for transport",
      icon: Revenue,
    },
  ];

  // Transform API data to match your component structure
  const statusData = vetStats?.data
    ? [
        {
          title: vetStats.data.pendingCertificates.label,
          amount: vetStats.data.pendingCertificates.total.toString(),
          change:
            vetStats.data.pendingCertificates.moreThanLastMonth === "N/A"
              ? ""
              : vetStats.data.pendingCertificates.moreThanLastMonth.replace(
                  "%",
                  ""
                ),
          unit: `${vetStats.data.pendingCertificates.pending} pending`,
          icon: Patients,
        },
        {
          title: vetStats.data.certifiedForTransport.label,
          amount: vetStats.data.certifiedForTransport.total.toString(),
          change:
            vetStats.data.certifiedForTransport.moreThanLastMonth === "N/A"
              ? ""
              : vetStats.data.certifiedForTransport.moreThanLastMonth.replace(
                  "%",
                  ""
                ),
          unit: "vs last month",
          icon: Doctors,
        },
        {
          title: vetStats.data.animalRequiringVetVisit.label,
          amount: vetStats.data.animalRequiringVetVisit.total.toString(),
          change: "",
          unit: "Current in transit",
          icon: Rating,
        },
        {
          title: vetStats.data.transportRequest.label,
          amount: vetStats.data.transportRequest.total.toString(),
          change: "",
          unit: `${vetStats.data.transportRequest.approved} approved ${
            vetStats.data.transportRequest.total -
            vetStats.data.transportRequest.approved
          } pending`,
          icon: Bookings,
        },
        {
          title: vetStats.data.healthCertificates.label,
          amount: vetStats.data.healthCertificates.total.toString(),
          change:
            vetStats.data.healthCertificates.moreThanLastMonth === "N/A"
              ? ""
              : vetStats.data.healthCertificates.moreThanLastMonth.replace(
                  "%",
                  ""
                ),
          unit: "Not fit for transport",
          icon: Revenue,
        },
      ]
    : defaultData;

  if (isLoading) {
    return <div>Loading vet statistics...</div>;
  }

  if (error) {
    console.error("Failed to fetch vet stats:", error);
    // Continue with default data if there's an error
  }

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
              className="w-full h-56 p-6 bg-white rounded-2xl flex flex-col justify-between border border-[#CED4DA] space-y-4 transition-all hover:shadow-md"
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

export default DashboardCard;

// import { FaArrowUp } from "react-icons/fa";
// import Patients from "@/assets/Dashboard (9).png";
// import Doctors from "@/assets/Dashboard (10).png";
// import Bookings from "@/assets/Dashboard (12).png";
// import Rating from "@/assets/Dashboard (11).png";
// import Revenue from "@/assets/Dashboard (13).png";

// const DashboardCard = () => {
//   const statusData = [
//     {
//       title: "Pending Certifications",
//       amount: "05",
//       change: "",
//       unit: "8 in process for waiting",
//       icon: Patients,
//     },
//     {
//       title: "Certified for Transport",
//       amount: "200",
//       change: "12",
//       unit: "vs last month",
//       icon: Doctors,
//     },
//     {
//       title: "Animals Requiring Vet Visit",
//       amount: "7",
//       change: "",
//       unit: "Current in transit",
//       icon: Rating,
//     },
//     {
//       title: "Transport Requests",
//       amount: "15",
//       change: "",
//       unit: "6 aproved 9 pending",
//       icon: Bookings,
//     },
//     {
//       title: "Health Certification Issues",
//       amount: "03",
//       change: "",
//       unit: "Not fit for transport",
//       icon: Revenue,
//     },
//   ];

//   return (
//     <div className="w-full">
//       <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 w-full">
//         {statusData.map((single) => {
//           const isNegative = single.change.startsWith("-");
//           const changeValue = single.change.replace("-", "");
//           const changeColor = isNegative ? "#E35A5F" : "#12CC1E";

//           return (
//             <div
//               key={single.title}
//               className="w-full h-56 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4 transition-all hover:shadow-md"
//             >
//               {/* Top Section */}
//               <div className="space-y-2">
//                 <div className=" border border-[#F6F4F2] w-12 h-12 rounded-xl  flex items-center justify-center">
//                   <img src={single.icon} alt={single.title} className=" " />
//                 </div>

//                 <h1
//                   className="text-lg leading-[160%] font-medium"
//                   style={{ color: "#343A40" }}
//                 >
//                   {single.title}
//                 </h1>
//               </div>

//               {/* Bottom Section */}
//               <div className="space-y-1">
//                 <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">
//                   {single.amount}
//                 </h2>

//                 <div className="flex items-center gap-1 text-sm">
//                   {single.change && (
//                     <>
//                       <FaArrowUp
//                         className="transition-transform"
//                         style={{
//                           color: changeColor,
//                           transform: isNegative ? "rotate(180deg)" : "none",
//                         }}
//                       />
//                       <span style={{ color: changeColor }}>
//                         {isNegative ? "-" : "+"}
//                         {changeValue}%
//                       </span>
//                     </>
//                   )}

//                   <span className="text-gray-500 ml-1">{single.unit}</span>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default DashboardCard;
