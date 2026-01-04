// DriverProfile.tsx
import { useParams, Link, useSearchParams } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";

import { mapDriverToUI } from "@/redux/types/selDriverTypes";
import contract from "@/assets/shelter/icon/ContractInfo.svg";
import mapIcon from "@/assets/shelter/icon/map.svg";
import phoneIcon from "@/assets/shelter/icon/phone.svg";
import messageIcon from "@/assets/shelter/icon/message.svg";
import VehicleIcon from "@/assets/shelter/icon/Vehicle.svg";
import ModelCarIcon from "@/assets/shelter/icon/ModelCar.svg";
import CalendarIcon from "@/assets/shelter/icon/calendar-plus.svg";
import LicenseIcon from "@/assets/shelter/icon/LicensePlate.svg";
import CapacityIcon from "@/assets/shelter/icon/capacity.svg";
import OneTimeIcon from "@/assets/shelter/photo/OneTime.svg";
import PerformanceIcon from "@/assets/shelter/icon/Performance.svg";
import CarTotalIcon from "@/assets/shelter/photo/Car.svg";
import CompletionRatingIcon from "@/assets/shelter/photo/CompitiionRating.svg";
import YearsExperienceIcon from "@/assets/shelter/photo/YearsExperience.svg";
import ClockIcon from "@/assets/shelter/photo/OneTime.svg";
import SpecializationIcon from "@/assets/shelter/icon/specialization.svg";
import VerifyIcon from "@/assets/shelter/icon/verify.svg";
import { useGetDriverByIdQuery } from "@/redux/features/driver/shelter/SelDriverApi";
import { AssignTripModal } from "./AssignTripModal";
import { useState } from "react";

const DriverProfile = () => {
  const { name } = useParams<{ name: string }>();
  const [open, setOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const driverId = searchParams.get("driverId") || "";
  console.log(name);
  // Fetch driver data
  const {
    data: driverResponse,
    isLoading,
    error,
  } = useGetDriverByIdQuery(driverId, {
    skip: !driverId,
  });

  if (isLoading) {
    return (
      <div className="bg-[#F8F9FB] min-h-screen p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="bg-white rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-5">
              <div className="w-24 h-24 bg-gray-200 rounded-xl"></div>
              <div className="space-y-3">
                <div className="h-8 bg-gray-200 rounded w-48"></div>
                <div className="h-4 bg-gray-200 rounded w-64"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !driverResponse) {
    return (
      <div className=" min-h-screen p-6">
        <div className="flex items-center mb-6">
          <Link
            to="/shelter-dashboard/drivers"
            className="text-blue-700 font-medium cursor-pointer flex items-center"
          >
            <IoMdArrowRoundBack className="inline-block mr-2" />
            Back to Driver List
          </Link>
        </div>
        <div className="text-center py-10">
          <p className="text-red-600">Failed to load driver details.</p>
          <Link
            to="/shelter-dashboard/drivers"
            className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Return to Drivers
          </Link>
        </div>
      </div>
    );
  }

  const driver = driverResponse.data;
  const uiDriver = mapDriverToUI(driver);

  // Status color function
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-700";
      case "In Break":
        return "bg-orange-100 text-orange-700";
      case "On Route":
        return "bg-purple-100 text-purple-700";
      case "Off Duty":
        return "bg-gray-200 text-gray-600";
      default:
        return "bg-gray-200 text-gray-600";
    }
  };

  // Format time
  const formatTime = (time: string) => {
    if (!time) return "Not specified";
    try {
      return new Date(`2000-01-01T${time}`).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } catch {
      return time;
    }
  };

  return (
    <div className=" min-h-screen ">
      {/* Back Button */}
      <div className="flex items-center mb-6">
        <Link
          to="/shelter-dashboard/drivers"
          className="text-blue-700 font-medium cursor-pointer flex items-center hover:text-blue-800"
        >
          <IoMdArrowRoundBack className="inline-block mr-2" />
          Back to Driver List
        </Link>
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-2xl p-6 shadow-md border border-[#CED4DA] mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={uiDriver.image}
              alt={driver.userName}
              className="w-24 h-24 rounded-xl object-cover border border-gray-300"
            />
            <div>
              <h2 className="text-2xl font-semibold">{driver.userName}</h2>
              <p className="text-gray-500">
                {driver.vehicleType} Transport Specialist
              </p>

              <div className="flex items-center gap-3 mt-3 flex-wrap">
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                    uiDriver.status
                  )}`}
                >
                  {uiDriver.status}
                </span>
                <span className="text-gray-600 flex items-center text-sm">
                  ⭐ {uiDriver.rating.toFixed(1)}
                </span>
                <span className="text-gray-600 text-sm">
                  {uiDriver.trips} trips
                </span>
                <span className="text-gray-600 text-sm">
                  {driver.yearsOfExperience} years experience
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition self-start md:self-center font-medium"
          >
            Assign Trip
          </button>
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Information */}
        <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
          <h3 className="font-semibold text-lg mb-4 flex items-center">
            <img src={contract} alt="Contact" className="w-5 h-5 mr-2" />
            Contact Information
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
              <span className="text-gray-600 flex items-center">
                <img src={mapIcon} alt="Address" className="w-5 h-5 mr-2" />
                Address:
              </span>
              <span className="font-medium text-right max-w-[60%] text-sm">
                {driver.address}, {driver.state}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
              <span className="text-gray-600 flex items-center">
                <img src={phoneIcon} alt="Phone" className="w-5 h-5 mr-2" />
                Phone:
              </span>
              <span className="font-medium">{driver.userPhone}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
              <span className="text-gray-600 flex items-center">
                <img src={messageIcon} alt="Email" className="w-5 h-5 mr-2" />
                Email:
              </span>
              <span className="font-medium truncate">{driver.userEmail}</span>
            </div>
          </div>
        </div>

        {/* Vehicle Information */}
        <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
          <h3 className="font-semibold text-lg mb-4 flex items-center">
            <img src={VehicleIcon} alt="Vehicle" className="w-5 h-5 mr-2" />
            Vehicle Information
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
              <span className="text-gray-600 flex items-center">
                <img src={ModelCarIcon} alt="Type" className="w-5 h-5 mr-2" />
                Vehicle Type:
              </span>
              <span className="font-medium">{driver.vehicleType}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
              <span className="text-gray-600 flex items-center">
                <img
                  src={CapacityIcon}
                  alt="Capacity"
                  className="w-5 h-5 mr-2"
                />
                Capacity:
              </span>
              <span className="font-medium">
                {driver.vehicleCapacity} animals
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
              <span className="text-gray-600 flex items-center">
                <img
                  src={CalendarIcon}
                  alt="Experience"
                  className="w-5 h-5 mr-2"
                />
                Experience:
              </span>
              <span className="font-medium">
                {driver.yearsOfExperience} years
              </span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
              <span className="text-gray-600 flex items-center">
                <img src={LicenseIcon} alt="Hours" className="w-5 h-5 mr-2" />
                Available Hours:
              </span>
              <span className="font-medium">
                {formatTime(driver.startTime)} - {formatTime(driver.endTime)}
              </span>
            </div>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="space-y-6">
          <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
            <h3 className="font-semibold text-lg mb-4 flex items-center">
              <img
                src={PerformanceIcon}
                alt="Performance"
                className="w-5 h-5 mr-2"
              />
              Performance Statistics
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg h-28 flex flex-col justify-center items-center">
                <div>
                  <img
                    src={CarTotalIcon}
                    alt="Total Trips"
                    className="w-9 h-9"
                  />
                </div>
                <p className="text-2xl font-bold mt-2">{uiDriver.trips}</p>
                <p className="text-gray-500 text-sm mt-1">Total Trips</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg h-28 flex flex-col justify-center items-center">
                <div>
                  <img
                    src={CompletionRatingIcon}
                    alt="Completion Rate"
                    className="w-9 h-9"
                  />
                </div>
                <p className="text-2xl font-bold mt-2">98%</p>
                <p className="text-gray-500 text-sm mt-1">Completion Rate</p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg h-28 flex flex-col justify-center items-center">
                <div>
                  <img
                    src={OneTimeIcon}
                    alt="On-time Rate"
                    className="w-9 h-9 pt-2"
                  />
                </div>
                <p className="text-2xl font-bold mt-2">96%</p>
                <p className="text-gray-500 text-sm mt-1">On-time Rate</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg h-28 flex flex-col justify-center items-center">
                <div>
                  <img
                    src={YearsExperienceIcon}
                    alt="Experience"
                    className="w-9 h-9 pt-1"
                  />
                </div>
                <p className="text-2xl font-bold mt-2">
                  {driver.yearsOfExperience}y
                </p>
                <p className="text-gray-500 text-sm mt-1">Experience</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA] lg:col-span-2">
            <h3 className="font-semibold text-lg mb-4 flex items-center">
              <img
                src={SpecializationIcon}
                alt="Specialization"
                className="w-5 h-5 mr-2"
              />
              Specialization & Certifications
            </h3>
            <p className="p-3 bg-blue-50 border border-[#CED4DA] rounded-lg mb-4">
              <span className="font-medium">Primary Specialization: </span>
              {driver.vehicleType} transport with {driver.yearsOfExperience}{" "}
              years experience
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm flex items-center">
                <img src={VerifyIcon} alt="Verified" className="w-5 h-5 mr-2" />
                Animal First Aid Certified
              </span>
              <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm flex items-center">
                <img src={VerifyIcon} alt="Verified" className="w-5 h-5 mr-2" />
                Safe Transport Specialist
              </span>
              <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm flex items-center">
                <img src={VerifyIcon} alt="Verified" className="w-5 h-5 mr-2" />
                Pet CPR Certified
              </span>
              <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm flex items-center">
                <img src={VerifyIcon} alt="Verified" className="w-5 h-5 mr-2" />
                {driver.vehicleType} Expert
              </span>
            </div>
          </div>
        </div>

        {/* Weekly Availability */}
        <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
          <h3 className="font-semibold text-lg mb-4 flex items-center">
            <img src={ClockIcon} alt="Availability" className="w-5 h-5 mr-2" />
            Weekly Availability
          </h3>
          <div className="space-y-3">
            {[
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ].map((day) => (
              <div
                key={day}
                className="flex justify-between items-center p-2 hover:bg-gray-50 rounded"
              >
                <span className="text-gray-700">{day}</span>
                <span
                  className={`font-medium ${
                    day === "Sunday" ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {day === "Sunday"
                    ? "Off"
                    : `${formatTime(driver.startTime)} – ${formatTime(
                        driver.endTime
                      )}`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Trips */}
        <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA] lg:col-span-2">
          <h3 className="font-semibold text-lg mb-4">Recent Trips</h3>
          <div className="space-y-4">
            {[
              {
                id: "TR-045",
                pet: "Max (Golden Retriever)",
                date: "2025-10-28",
              },
              {
                id: "TR-042",
                pet: "Luna & Bella (Bonded Pair)",
                date: "2025-10-27",
              },
              {
                id: "TR-039",
                pet: "Charlie (Tabby Cat)",
                date: "2025-10-26",
              },
            ].map((trip) => (
              <div
                key={trip.id}
                className="border border-[#CED4DA] p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center bg-gray-50 hover:bg-gray-100 transition"
              >
                <div className="mb-3 sm:mb-0">
                  <p className="font-medium">
                    {trip.id} - {trip.pet}
                  </p>
                  <p className="text-gray-500 text-sm">{trip.date}</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  Completed
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AssignTripModal
        name={name || ""}
        driverId={driverId}
        open={open}
        onOpenChange={setOpen}
        onAssign={(id) => {
          console.log("Assigned request:", id);
          setOpen(false);
        }}
      />
    </div>
  );
};

export default DriverProfile;

// // DriverProfile.tsx (updated with real data)
// import { useParams, Link, useSearchParams } from "react-router-dom";
// import { IoMdArrowRoundBack } from "react-icons/io";
// import { useGetDriverByIdQuery, useGetDriverTripsQuery } from "@/redux/features/driver/shelter/selDriverApi";
// import { mapDriverToUI } from "@/redux/types/selDriverTypes";
// // import { useGetDriverByIdQuery } from "@/redux/features/drivers/SelDriverApi";
// // import { useGetDriverTripsQuery } from "@/redux/features/drivers/SelDriverApi";
// // import { mapDriverToUI } from "@/redux/features/drivers/SelDriverTypes";

// // ... import your icons as before

// const DriverProfile = () => {
//   const { name } = useParams<{ name: string }>();
//   const [searchParams] = useSearchParams();
//   const driverId = searchParams.get("driverId") || "";

//   // Fetch driver data
//   const {
//     data: driverResponse,
//     isLoading,
//     error,
//   } = useGetDriverByIdQuery(driverId, {
//     skip: !driverId,
//   });

//   // Fetch driver trips
//   const {
//     data: tripsResponse,
//     isLoading: tripsLoading,
//   } = useGetDriverTripsQuery(
//     { driverId, page: 1, limit: 5 },
//     { skip: !driverId }
//   );

//   if (isLoading) {
//     return (
//       <div className="bg-[#F8F9FB] min-h-screen p-6">
//         <div className="animate-pulse">
//           <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
//           <div className="bg-white rounded-2xl p-6 mb-6">
//             <div className="flex items-center gap-5">
//               <div className="w-24 h-24 bg-gray-200 rounded-xl"></div>
//               <div className="space-y-3">
//                 <div className="h-8 bg-gray-200 rounded w-48"></div>
//                 <div className="h-4 bg-gray-200 rounded w-64"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error || !driverResponse) {
//     return (
//       <div className="bg-[#F8F9FB] min-h-screen p-6">
//         <div className="flex items-center mb-6">
//           <Link
//             to="/shelter-dashboard/drivers"
//             className="text-blue-700 font-medium cursor-pointer flex items-center"
//           >
//             <IoMdArrowRoundBack className="inline-block" />
//             Back to Driver List
//           </Link>
//         </div>
//         <div className="text-center py-10">
//           <p className="text-red-600">Failed to load driver details.</p>
//         </div>
//       </div>
//     );
//   }

//   const driver = driverResponse.data;
//   const uiDriver = mapDriverToUI(driver);

//   // Calculate statistics (you may need to adjust based on actual data)
//   const totalTrips = tripsResponse?.data?.length || 0;
//   const completionRate = 98; // This should come from driver stats
//   const onTimeRate = 96; // This should come from driver stats

//   // Status color function
//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Available":
//         return "bg-green-100 text-green-700";
//       case "In Break":
//         return "bg-orange-100 text-orange-700";
//       case "On Route":
//         return "bg-purple-100 text-purple-700";
//       case "Off Duty":
//         return "bg-gray-200 text-gray-600";
//       default:
//         return "bg-gray-200 text-gray-600";
//     }
//   };

//   return (
//     <div className="bg-[#F8F9FB] min-h-screen">
//       {/* Back Button */}
//       <div className="flex items-center mb-6">
//         <Link
//           to="/shelter-dashboard/drivers"
//           className="text-blue-700 font-medium cursor-pointer flex items-center"
//         >
//           <IoMdArrowRoundBack className="inline-block" />
//           Back to Driver List
//         </Link>
//       </div>

//       {/* Header Card */}
//       <div className="bg-white rounded-2xl p-6 shadow-md border border-[#CED4DA] mb-6">
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
//           <div className="flex items-center gap-5">
//             <img
//               src={uiDriver.image}
//               alt={driver.userName}
//               className="w-24 h-24 rounded-xl object-cover"
//             />
//             <div>
//               <h2 className="text-2xl font-semibold">{driver.userName}</h2>
//               <p className="text-gray-500">
//                 {driver.vehicleType} Transport Specialist
//               </p>

//               <div className="flex items-center gap-3 mt-3 flex-wrap">
//                 <span
//                   className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
//                     uiDriver.status
//                   )}`}
//                 >
//                   {uiDriver.status}
//                 </span>
//                 <span className="text-gray-600 flex items-center text-sm">
//                   ⭐ {uiDriver.rating}
//                 </span>
//                 <span className="text-gray-600 text-sm">
//                   {totalTrips} trips
//                 </span>
//                 <span className="text-gray-600 text-sm">
//                   {driver.yearsOfExperience} years experience
//                 </span>
//               </div>
//             </div>
//           </div>

//           <button className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition self-start md:self-center">
//             Assign Trip
//           </button>
//         </div>
//       </div>

//       {/* GRID - Same structure but with real data */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Contact Information */}
//         <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
//           <h3 className="font-semibold text-lg mb-4">
//             <img src={contract} alt="" className="w-5 h-5 inline-block mr-1" />
//             Contact Information
//           </h3>
//           <div className="space-y-4">
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={map} alt="" className="w-5 h-5 inline-block mr-1" />
//                 Address:
//               </span>
//               <span className="font-medium text-right">{driver.address}, {driver.state}</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={phone} alt="" className="w-5 h-5 inline-block mr-1" />
//                 Phone:
//               </span>
//               <span className="font-medium">{driver.userPhone}</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={message} alt="" className="w-5 h-5 inline-block mr-1" />
//                 Email:
//               </span>
//               <span className="font-medium truncate">{driver.userEmail}</span>
//             </div>
//           </div>
//         </div>

//         {/* Vehicle Information */}
//         <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
//           <h3 className="font-semibold text-lg mb-4">
//             <img src={Vehicle} alt="" className="w-5 h-5 inline-block mr-1" />
//             Vehicle Information
//           </h3>
//           <div className="space-y-4">
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={ModelCar} alt="" className="w-5 h-5 inline-block mr-1" />
//                 Vehicle Type:
//               </span>
//               <span className="font-medium">{driver.vehicleType}</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={Capacity} alt="" className="w-5 h-5 inline-block mr-1" />
//                 Capacity:
//               </span>
//               <span className="font-medium">{driver.vehicleCapacity} animals</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={Calander} alt="" className="w-5 h-5 inline-block mr-1" />
//                 Experience:
//               </span>
//               <span className="font-medium">{driver.yearsOfExperience} years</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={Licence} alt="" className="w-5 h-5 inline-block mr-1" />
//                 Available Hours:
//               </span>
//               <span className="font-medium">{driver.startTime} - {driver.endTime}</span>
//             </div>
//           </div>
//         </div>

//         {/* ... Rest of the component remains similar but uses real data ... */}
//       </div>
//     </div>
//   );
// };

// export default DriverProfile;

// // DriverProfile.tsx
// import { useParams, Link } from "react-router-dom";
// import driversData from "./driversData";
// import { IoMdArrowRoundBack } from "react-icons/io";

// import contract from "@/assets/shelter/icon/ContractInfo.svg";

// import map from "@/assets/shelter/icon/map.svg";
// import phone from "@/assets/shelter/icon/phone.svg";
// import message from "@/assets/shelter/icon/message.svg";
// import Vehicle from "@/assets/shelter/icon/Vehicle.svg";
// import ModelCar from "@/assets/shelter/icon/ModelCar.svg";
// import Calander from "@/assets/shelter/icon/calendar-plus.svg";
// import Licence from "@/assets/shelter/icon/LicensePlate.svg";
// import Capacity from "@/assets/shelter/icon/capacity.svg";
// import OneTime from "@/assets/shelter/photo/OneTime.svg";
// import Performance from "@/assets/shelter/icon/Performance.svg";
// import CarTotal from "@/assets/shelter/photo/Car.svg";
// import CompitiionRating from "@/assets/shelter/photo/CompitiionRating.svg";

// import YearsExperience from "@/assets/shelter/photo/YearsExperience.svg";
// import clock from "@/assets/shelter/photo/OneTime.svg";

// import Specialization from "@/assets/shelter/icon/specialization.svg";
// import verify from "@/assets/shelter/icon/verify.svg";
// const DriverProfile = () => {
//   const { name } = useParams<{ name: string }>();
//   const decodedName = decodeURIComponent(name || "");
//   const driver = driversData.find((d) => d.name === decodedName);

//   if (!driver) return <p className="p-6">Driver not found</p>;

//   // Status color function
//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Available":
//         return "bg-green-100 text-green-700";
//       case "In Break":
//         return "bg-orange-100 text-orange-700";
//       case "On Route":
//         return "bg-purple-100 text-purple-700";
//       case "Off Duty":
//         return "bg-gray-200 text-gray-600";
//       default:
//         return "bg-gray-200 text-gray-600";
//     }
//   };

//   return (
//     <div className=" bg-[#F8F9FB] min-h-screen">
//       {/* Back Button */}
//       <div className="flex items-center mb-6">
//         <Link
//           to="/shelter-dashboard/drivers"
//           className="text-blue-700 font-medium cursor-pointer flex items-center"
//         >
//           <IoMdArrowRoundBack className=" inline-block" />
//           Back to Driver List
//         </Link>
//       </div>

//       {/* Header Card */}
//       <div className="bg-white rounded-2xl p-6 shadow-md border border-[#CED4DA] mb-6">
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
//           <div className="flex items-center gap-5">
//             <img
//               src={driver.image}
//               alt={driver.name}
//               className="w-24 h-24 rounded-xl object-cover"
//             />
//             <div>
//               <h2 className="text-2xl font-semibold">{driver.name}</h2>
//               <p className="text-gray-500">
//                 Professional Animal Transport Driver
//               </p>

//               <div className="flex items-center gap-3 mt-3 flex-wrap">
//                 {/* Status */}
//                 <span
//                   className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
//                     driver.status
//                   )}`}
//                 >
//                   {driver.status}
//                 </span>

//                 {/* Rating */}
//                 <span className="text-gray-600 flex items-center text-sm">
//                   ⭐ {driver.rating}
//                 </span>

//                 {/* Trips */}
//                 <span className="text-gray-600 text-sm">
//                   {driver.trips} trips
//                 </span>
//               </div>
//             </div>
//           </div>

//           <button className="px-6 py-2 cursor-pointer cursor-pointer bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition self-start md:self-center">
//             Assign Trip
//           </button>
//         </div>
//       </div>

//       {/* GRID */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Contact Information */}
//         <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
//           <h3 className="font-semibold text-lg mb-4">
//             <img
//               src={contract}
//               alt=""
//               className=" w-5 h-5 inline-block mr-1 "
//             />
//             Contact Information
//           </h3>
//           <div className="space-y-4">
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img src={map} alt="" className=" w-5 h-5 inline-block mr-1 " />
//                 Address:
//               </span>
//               <span className="font-medium text-right">{driver.location}</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img
//                   src={phone}
//                   alt=""
//                   className=" w-5 h-5 inline-block mr-1 "
//                 />
//                 Phone:
//               </span>
//               <span className="font-medium">{driver.phone}</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img
//                   src={message}
//                   alt=""
//                   className=" w-5 h-5 inline-block mr-1 "
//                 />
//                 Email:
//               </span>
//               <span className="font-medium truncate">{driver.email}</span>
//             </div>
//           </div>
//         </div>

//         {/* Vehicle Information */}
//         <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
//           <h3 className="font-semibold text-lg mb-4">
//             <img src={Vehicle} alt="" className=" w-5 h-5 inline-block mr-1 " />
//             Vehicle Information
//           </h3>
//           <div className="space-y-4">
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img
//                   src={ModelCar}
//                   alt=""
//                   className=" w-5 h-5 inline-block mr-1 "
//                 />
//                 Model:
//               </span>
//               <span className="font-medium">Transit Van</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img
//                   src={Calander}
//                   alt=""
//                   className=" w-5 h-5 inline-block mr-1 "
//                 />
//                 Year:
//               </span>
//               <span className="font-medium">2023</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img
//                   src={Licence}
//                   alt=""
//                   className=" w-5 h-5 inline-block mr-1 "
//                 />
//                 License Plate:
//               </span>
//               <span className="font-medium">PT-20215</span>
//             </div>
//             <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-[#CED4DA]">
//               <span className="text-gray-600">
//                 <img
//                   src={Capacity}
//                   alt=""
//                   className=" w-5 h-5 inline-block mr-1 "
//                 />
//                 Capacity:
//               </span>
//               <span className="font-medium">4-6 Animals</span>
//             </div>
//           </div>
//         </div>

//         {/* Performance Stats */}
//         <div className=" space-y-6">
//           <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
//             <h3 className="font-semibold text-lg mb-4">
//               <img
//                 src={Performance}
//                 alt=""
//                 className=" w-5 h-5 inline-block mr-1 "
//               />{" "}
//               Performance Statistics
//             </h3>

//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {/* Stat Box */}
//               <div className="p-4 bg-blue-50 rounded-lg h-28 flex flex-col justify-center items-center">
//                 <div>
//                   <img
//                     src={CarTotal}
//                     alt=""
//                     className=" w-9 h-9 inline-block mr-1 "
//                   />
//                 </div>
//                 <p className="text-2xl font-bold">{driver.trips}</p>
//                 <p className="text-gray-500 text-sm mt-1">Total Trips</p>
//               </div>

//               <div className="p-4 bg-green-50 rounded-lg h-28 flex flex-col justify-center items-center">
//                 <div>
//                   <img
//                     src={CompitiionRating}
//                     alt=""
//                     className=" w-9 h-9 inline-block mr-1 "
//                   />
//                 </div>
//                 <p className="text-2xl font-bold">98%</p>
//                 <p className="text-gray-500 text-sm mt-1">Completion Rate</p>
//               </div>

//               <div className="p-4 bg-yellow-50 rounded-lg h-28 flex flex-col justify-center items-center">
//                 <div>
//                   <img
//                     src={OneTime}
//                     alt=""
//                     className=" w-9 h-9 inline-block mr-1 pt-2 "
//                   />
//                 </div>
//                 <p className="text-2xl font-bold">96%</p>
//                 <p className="text-gray-500 text-sm mt-1">On-time Rate</p>
//               </div>

//               <div className="p-4 bg-purple-50 rounded-lg h-28 flex flex-col justify-center items-center">
//                 <div>
//                   <img
//                     src={YearsExperience}
//                     alt=""
//                     className=" w-9 h-9 inline-block mr-1 pt-1 "
//                   />
//                 </div>
//                 <p className="text-2xl font-bold">3y</p>
//                 <p className="text-gray-500 text-sm mt-1">Experience</p>
//               </div>
//             </div>
//           </div>
//           <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA] lg:col-span-2">
//             <h3 className="font-semibold text-lg mb-4">
//               <img
//                 src={Specialization}
//                 alt=""
//                 className=" w-5 h-5 inline-block mr-1 "
//               />{" "}
//               Specialization & Certifications
//             </h3>
//             <p className="p-3 bg-blue-50 border border-[#CED4DA]  rounded-lg mb-4">
//               <span className="font-medium">Primary Specialization: </span>
//               {driver.specialization}
//             </p>
//             <div className="flex flex-wrap gap-3">
//               <span className="border border-[#CED4DA]  px-4 py-2 rounded-xl bg-gray-50 text-sm">
//                 <img
//                   src={verify}
//                   alt=""
//                   className=" w-8 h-8 inline-block mr-1 pt-2 "
//                 />
//                 Animal First Aid Certified
//               </span>
//               <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm">
//                 <img
//                   src={verify}
//                   alt=""
//                   className=" w-8 h-8 inline-block mr-1 pt-2 "
//                 />
//                 Safe Transport Specialist
//               </span>
//               <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm">
//                 <img
//                   src={verify}
//                   alt=""
//                   className=" w-8 h-8 inline-block mr-1 pt-2 "
//                 />
//                 Pet CPR Certified
//               </span>
//               <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm">
//                 <img
//                   src={verify}
//                   alt=""
//                   className=" w-8 h-8 inline-block mr-1 pt-2 "
//                 />
//                 Bonded Pairs Expert
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Weekly Availability */}
//         <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA]">
//           <h3 className="font-semibold text-lg mb-4">
//             <img src={clock} alt="" className=" w-5 h-5 inline-block mr-1 " />{" "}
//             Weekly Availability
//           </h3>
//           <div className="space-y-3">
//             {[
//               "Monday",
//               "Tuesday",
//               "Wednesday",
//               "Thursday",
//               "Friday",
//               "Saturday",
//               "Sunday",
//             ].map((day) => (
//               <div key={day} className="flex justify-between items-center p-2">
//                 <span className="text-gray-700">{day}</span>
//                 <span
//                   className={`font-medium ${
//                     day === "Sunday" ? "text-red-600" : "text-green-600"
//                   }`}
//                 >
//                   {day === "Sunday" ? "Off" : "8:00 AM – 6:00 PM"}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Specialization
//         <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA] lg:col-span-2">
//           <h3 className="font-semibold text-lg mb-4">
//             🎖 Specialization & Certifications
//           </h3>
//           <p className="p-3 bg-blue-50 border border-[#CED4DA]  rounded-lg mb-4">
//             <span className="font-medium">Primary Specialization: </span>
//             {driver.specialization}
//           </p>
//           <div className="flex flex-wrap gap-3">
//             <span className="border border-[#CED4DA]  px-4 py-2 rounded-xl bg-gray-50 text-sm">
//               Animal First Aid Certified
//             </span>
//             <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm">
//               Safe Transport Specialist
//             </span>
//             <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm">
//               Pet CPR Certified
//             </span>
//             <span className="border border-[#CED4DA] px-4 py-2 rounded-xl bg-gray-50 text-sm">
//               Bonded Pairs Expert
//             </span>
//           </div>
//         </div> */}

//         {/* Recent Trips */}
//         <div className="bg-white p-6 shadow-md rounded-2xl border border-[#CED4DA] lg:col-span-2">
//           <h3 className="font-semibold text-lg mb-4"> Recent Trips</h3>
//           <div className="space-y-4">
//             {[
//               {
//                 id: "TR-045",
//                 pet: "Max (Golden Retriever)",
//                 date: "2025-10-28",
//               },
//               {
//                 id: "TR-042",
//                 pet: "Luna & Bella (Bonded)",
//                 date: "2025-10-27",
//               },
//               {
//                 id: "TR-039",
//                 pet: "Charlie (Tabby Cat)",
//                 date: "2025-10-26",
//               },
//             ].map((trip) => (
//               <div
//                 key={trip.id}
//                 className="border border-[#CED4DA] p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center bg-gray-50 hover:bg-gray-100 transition"
//               >
//                 <div className="mb-3 sm:mb-0">
//                   <p className="font-medium">
//                     {trip.id} - {trip.pet}
//                   </p>
//                   <p className="text-gray-500 text-sm">{trip.date}</p>
//                 </div>
//                 <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
//                   Completed
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DriverProfile;
