import { FaArrowUp } from "react-icons/fa";
import { useGetVetAppointmentsStatsQuery } from "@/redux/features/VetAppointmentsCard/VetAppointmentsCardApi"; // Updated
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, CalendarCheck, History } from "lucide-react";

const AppointmentCard = () => {
  const { data, isLoading, error } = useGetVetAppointmentsStatsQuery(); // Updated

  const statusData = [
    {
      title: "Today's Appointments",
      amount: data?.data?.todayAppointments?.toString() || "0",
      change: "",
      unit: "Scheduled for today",
      showPercentage: false,
      icon: <Calendar />,
      style: "bg-[#EDFDF2] text-[#189E4A]",
    },
    {
      title: "Upcoming Appointments",
      amount: data?.data?.upcomingAppointments?.toString() || "0",
      change: "",
      unit: "Scheduled for upcoming",
      showPercentage: false,
      icon: <History />,
      style: "bg-[#FFF4E0] text-[#FF8D28]",
    },
    {
      title: "Total Appointments Completed",
      amount: data?.data?.completedAppointments?.toString() || "0",
      change: "",
      unit: "Total appointments completed",
      showPercentage: false,
      icon: <CalendarCheck />,
      style: "bg-[#EFF4FF] text-[#2B4AE5]",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 w-full">
        {[1, 2, 3].map((index) => (
          <div
            key={index}
            className="w-full h-52 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4"
          >
            <div className="space-y-2">
              <Skeleton className="w-12 h-12 rounded-xl" />
              <Skeleton className="h-6 w-40" />
            </div>
            <div className="space-y-1">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600">Failed to load appointment statistics</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 w-full">
      {statusData.map((single) => {
        const isNegative = single.change && single.change.startsWith("-");
        const changeColor = isNegative ? "#E35A5F" : "#12CC1E";

        const isFirstCard = single.title === "Total Earnings";

        return (
          <div
            key={single.title}
            className="w-full h-52 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4 transition-all hover:shadow-md"
          >
            {/* Top Section */}
            <div className="space-y-2">
              <div
                className={`border  border-[#F6F4F2] w-12 h-12 rounded-xl flex items-center justify-center ${single.style}`}
              >
                <span> {single.icon}</span>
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

              {/* UNIT + % SECTION */}
              <div className="flex items-center gap-1 h-4">
                {/* % only for first card */}
                {isFirstCard && single.showPercentage && (
                  <>
                    <FaArrowUp
                      className="transition-transform"
                      style={{
                        color: changeColor,
                        transform: isNegative ? "rotate(180deg)" : "none",
                      }}
                    />
                    <span
                      style={{
                        color: changeColor,
                        fontFamily: "Arial",
                        fontWeight: 400,
                        fontSize: "12px",
                        lineHeight: "16px",
                      }}
                    >
                      {single.change}%
                    </span>
                  </>
                )}

                {/* Unit text */}
                <span
                  style={{
                    color: "#6A7282",
                    fontFamily: "Arial",
                    fontSize: "12px",
                    fontWeight: 400,
                    lineHeight: "16px",
                  }}
                >
                  {single.unit}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AppointmentCard;
// import Patients from "@/assets/das3.png";
// import Doctors from "@/assets/das2.png";
// import Clinics from "@/assets/das3.png";
// import { FaArrowUp } from "react-icons/fa";

// const AppoinmentCard = () => {
//   const statusData = [
//     {
//       title: "Today's Appointments",
//       amount: "05",
//       change: "12.5",
//       unit: "Scheduled for today",
//       showPercentage: true,
//       icon: Patients,
//     },
//     {
//       title: "Upcoming Appointments",
//       amount: "02",
//       change: "",
//       unit: "Scheduled for next week",
//       showPercentage: false,
//       icon: Doctors,
//     },
//     {
//       title: "Total Appointments Completed",
//       amount: "30",
//       change: "",
//       unit: "Total appointments completed",
//       showPercentage: false,
//       icon: Clinics,
//     },
//   ];

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 w-full">
//       {statusData.map((single) => {
//         const isNegative = single.change && single.change.startsWith("-");
//         const changeColor = isNegative ? "#E35A5F" : "#12CC1E";

//         const isFirstCard = single.title === "Total Earnings";

//         return (
//           <div
//             key={single.title}
//             className="w-full h-52 p-6 bg-white rounded-2xl flex flex-col justify-between shadow-sm space-y-4 transition-all hover:shadow-md"
//           >
//             {/* Top Section */}
//             <div className="space-y-2">
//               <div className=" border border-[#F6F4F2] w-12 h-12 rounded-xl  flex items-center justify-center">
//                 <img src={single.icon} alt={single.title} className=" " />
//               </div>

//               <h1
//                 className="text-lg leading-[160%] font-medium"
//                 style={{ color: "#343A40" }}
//               >
//                 {single.title}
//               </h1>
//             </div>

//             {/* Bottom Section */}
//             <div className="space-y-1">
//               <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-black">
//                 {single.amount}
//               </h2>

//               {/* UNIT + % SECTION */}
//               <div
//                 className="flex items-center gap-1"
//                 style={{
//                   width: "auto",
//                   height: "16px",
//                   marginTop: "2px",
//                 }}
//               >
//                 {/* % only for first card */}
//                 {isFirstCard && single.showPercentage && (
//                   <>
//                     <FaArrowUp
//                       className="transition-transform"
//                       style={{
//                         color: changeColor,
//                         transform: isNegative ? "rotate(180deg)" : "none",
//                       }}
//                     />
//                     <span
//                       style={{
//                         color: changeColor,
//                         fontFamily: "Arial",
//                         fontWeight: 400,
//                         fontSize: "12px",
//                         lineHeight: "16px",
//                       }}
//                     >
//                       {single.change}%
//                     </span>
//                   </>
//                 )}

//                 {/* Unit text (text color ONLY, NO background) */}
//                 <span
//                   style={{
//                     color: "#6A7282",
//                     fontFamily: "Arial",
//                     fontSize: "12px",
//                     fontWeight: 400,
//                     lineHeight: "16px",
//                     marginTop: "-2px", // slightly higher
//                   }}
//                 >
//                   {single.unit}
//                 </span>
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default AppoinmentCard;
