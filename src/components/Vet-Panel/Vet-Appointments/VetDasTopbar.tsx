import SectionTitle from "@/common/SectionTitle";
import { useAppSelector } from "@/redux/hooks/redux-hook";

const VetDasTopbar: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  console.log(user);
  return (
    <div className="w-full ">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 mb-4 md:mb-6">
        <SectionTitle
          title={`Good Morning, ${user?.name} 👋`}
          description="This is your veterinarian dashboard overview"
        />
      </div>
    </div>
  );
};

export default VetDasTopbar;

// import { useState } from "react";
// import { Calendar } from "lucide-react";
// import SectionTitle from "@/common/SectionTitle";
// import img from "@/assets/ii.png";
// const VetDasTopbar: React.FC = () => {
//   const [selectedFilter, setSelectedFilter] = useState("Last 1 Week");
//   const [showFilterDropdown, setShowFilterDropdown] = useState(false);

//   const filterOptions = [
//     "Last 1 Week",
//     "Last 2 Weeks",
//     "Last 1 Month",
//     "Last 3 Months",
//     "All Time",
//   ];

//   return (
//     <div className="w-full ">
//       {/* Header Section */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 mb-4 md:mb-6">
//         <SectionTitle
//           title="Good Morning, Dr.Sarah 👋"
//           description="This is your veterinarian dashboard overview"
//         />

//         {/* Filters */}
//         <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
//           {/* Filter Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setShowFilterDropdown(!showFilterDropdown)}
//               className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 flex items-center justify-between gap-2 bg-white text-xs sm:text-sm transition"
//             >
//               <Calendar className="text-gray-600 w-4 h-4 shrink-0" />
//               <span className="text-gray-700 whitespace-nowrap">
//                 {selectedFilter}
//               </span>

//               <svg
//                 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 shrink-0"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M19 9l-7 7-7-7"
//                 />
//               </svg>
//             </button>

//             {/* Dropdown Menu */}
//             {showFilterDropdown && (
//               <div className="absolute mt-1 w-full sm:w-48 bg-white shadow-md rounded-lg z-50">
//                 {filterOptions.map((option) => (
//                   <div
//                     key={option}
//                     onClick={() => {
//                       setSelectedFilter(option);
//                       setShowFilterDropdown(false);
//                     }}
//                     className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-100"
//                   >
//                     {option}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Create button */}
//           <button className="w-full sm:w-auto bg-black cursor-pointer text-white px-3 sm:px-4 md:px-5 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 font-medium text-xs sm:text-sm transition">
//             <span className="text-base sm:text-lg leading-none">
//               <img src={img} alt="" />
//             </span>
//             <span className="whitespace-nowrap">Export</span>
//           </button>
//           {/* <button className="w-full sm:w-auto bg-blue-600 cursor-pointer text-white px-3 sm:px-4 md:px-5 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 font-medium text-xs sm:text-sm transition">
//                         <span className="text-base sm:text-lg leading-none">+</span>
//                         <span className="whitespace-nowrap">Import csv</span>
//                     </button> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VetDasTopbar;
