import { useState, useEffect } from "react";
import DriverCard from "./DriverCard";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
import { DriverUI } from "@/redux/types/selDriverTypes";
import { useGetApprovedDriversQuery } from "@/redux/features/shelter/selActiveTableApi";
import {
  setDrivers,
  setPagination,
  setLoading,
  setError,
} from "@/redux/features/driver/shelter/SelDriverSlice";

// import { DriverUI } from "@/redux/types/selDriverTypes";
// import { setDrivers, setPagination } from "@/redux/features/driver/shelter/SelDriverSlice";
// import { setLoading } from "@/redux/features/driver/driverSettingsSlice";
// import { setError } from "@/redux/features/driver/driverSlice";
// import { useGetApprovedDriversQuery } from "@/redux/features/shelter/selActiveTableApi";

const DriverList = () => {
  const dispatch = useAppDispatch();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 12;

  // Get drivers from RTK Query
  const {
    data: driversResponse,
    isLoading,
    error,
    refetch,
  } = useGetApprovedDriversQuery({
    page,
    limit,
    search,
  });

  // Get UI drivers from Redux store
  const uiDrivers = useAppSelector((state) => state.drivers.uiDrivers);
  const pagination = useAppSelector((state) => state.drivers.pagination);

  // Update Redux store when data changes
  useEffect(() => {
    if (driversResponse) {
      dispatch(setDrivers(driversResponse.data));
      if (driversResponse.metadata) {
        dispatch(setPagination(driversResponse.metadata));
      }
    }
  }, [driversResponse, dispatch]);

  // Handle search with debounce
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      refetch();
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [search, page, refetch]);

  // Handle loading and error states
  useEffect(() => {
    dispatch(setLoading(isLoading));
    if (error) {
      dispatch(setError("Failed to load drivers"));
    }
  }, [isLoading, error, dispatch]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-4 animate-pulse"
          >
            <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-600">
          Failed to load drivers. Please try again.
        </p>
        <button
          onClick={() => refetch()}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (uiDrivers.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-600">No drivers found.</p>
        {search && (
          <button
            onClick={() => setSearch("")}
            className="mt-2 text-blue-600 hover:underline"
          >
            Clear search
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      {/* Search bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search drivers by name, location, or specialization..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Drivers grid */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {uiDrivers.map((driver: DriverUI) => (
          <DriverCard
            key={driver.driverId}
            name={driver.name}
            trips={driver.trips}
            rating={driver.rating}
            status={driver.status}
            image={driver.image}
            location={driver.location}
            specialization={driver.specialization}
            phone={driver.phone}
            email={driver.email}
            driverId={driver.driverId}
            vehicleCapacity={driver.vehicleCapacity}
            yearsOfExperience={driver.yearsOfExperience}
          />
        ))}
      </div>

      {/* Pagination */}
      {pagination.totalPage > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          <button
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={page === 1}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">
            Page {page} of {pagination.totalPage}
          </span>
          <button
            onClick={() =>
              setPage((prev) => Math.min(pagination.totalPage, prev + 1))
            }
            disabled={page === pagination.totalPage}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default DriverList;

// // DriverList.tsx (updated with real data)
// import { useState, useEffect } from "react";
// import DriverCard from "./DriverCard";
// import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";
// import { useGetApprovedDriversQuery } from "@/redux/features/driver/shelter/selDriverApi";
// import { setDrivers, setError, setLoading, setPagination } from "@/redux/features/driver/shelter/selDriverSlice";
// import { DriverUI } from "@/redux/types/selDriverTypes";
// // import { useGetApprovedDriversQuery } from "@/redux/features/drivers/SelDriverApi";
// // import { useAppDispatch, useAppSelector } from "@/redux/hooks";
// // import { setDrivers, setPagination, setLoading, setError } from "@/redux/features/drivers/SelDriverSlice";
// // import { DriverUI } from "@/redux/features/drivers/SelDriverTypes";

// const DriverList = () => {
//   const dispatch = useAppDispatch();
//   const [page, setPage] = useState(1);
//   const [search, setSearch] = useState("");
//   const limit = 12; // Adjust based on your UI

//   // Get drivers from RTK Query
//   const {
//     data: driversResponse,
//     isLoading,
//     error,
//     refetch,
//   } = useGetApprovedDriversQuery({
//     page,
//     limit,
//     search,
//   });

//   // Get UI drivers from Redux store
//   const uiDrivers = useAppSelector((state) => state.drivers.uiDrivers);

//   // Update Redux store when data changes
//   useEffect(() => {
//     if (driversResponse) {
//       dispatch(setDrivers(driversResponse.data));
//       dispatch(setPagination(driversResponse.metadata));
//     }
//   }, [driversResponse, dispatch]);

//   // Handle search
//   useEffect(() => {
//     const debounceTimer = setTimeout(() => {
//       refetch();
//     }, 500);

//     return () => clearTimeout(debounceTimer);
//   }, [search, refetch]);

//   // Handle loading and error states
//   useEffect(() => {
//     dispatch(setLoading(isLoading));
//     if (error) {
//       dispatch(setError("Failed to load drivers"));
//     }
//   }, [isLoading, error, dispatch]);

//   if (isLoading) {
//     return (
//       <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {Array.from({ length: 8 }).map((_, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-xl shadow-md p-4 animate-pulse"
//           >
//             <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
//             <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//             <div className="h-4 bg-gray-200 rounded w-1/2"></div>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-10">
//         <p className="text-red-600">Failed to load drivers. Please try again.</p>
//         <button
//           onClick={() => refetch()}
//           className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   if (uiDrivers.length === 0) {
//     return (
//       <div className="text-center py-10">
//         <p className="text-gray-600">No drivers found.</p>
//         {search && (
//           <button
//             onClick={() => setSearch("")}
//             className="mt-2 text-blue-600 hover:underline"
//           >
//             Clear search
//           </button>
//         )}
//       </div>
//     );
//   }

//   return (
//     <div>
//       {/* Search bar */}
//       <div className="mb-6">
//         <input
//           type="text"
//           placeholder="Search drivers by name, location, or specialization..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       {/* Drivers grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {uiDrivers.map((driver: DriverUI) => (
//           <DriverCard
//             key={driver.driverId}
//             name={driver.name}
//             trips={driver.trips}
//             rating={driver.rating}
//             status={driver.status}
//             image={driver.image}
//             location={driver.location}
//             specialization={driver.specialization}
//             phone={driver.phone}
//             email={driver.email}
//             driverId={driver.driverId}
//           />
//         ))}
//       </div>

//       {/* Pagination */}
//       {driversResponse?.metadata.totalPage > 1 && (
//         <div className="mt-8 flex justify-center gap-2">
//           <button
//             onClick={() => setPage(prev => Math.max(1, prev - 1))}
//             disabled={page === 1}
//             className="px-4 py-2 border rounded-lg disabled:opacity-50"
//           >
//             Previous
//           </button>
//           <span className="px-4 py-2">
//             Page {page} of {driversResponse.metadata.totalPage}
//           </span>
//           <button
//             onClick={() => setPage(prev => Math.min(driversResponse.metadata.totalPage, prev + 1))}
//             disabled={page === driversResponse.metadata.totalPage}
//             className="px-4 py-2 border rounded-lg disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DriverList;

// import DriverCard from "./DriverCard";

// // Type definition for drivers
// interface DriverProps {
//   name: string;
//   trips: number;
//   rating: number;
//   status: "Available" | "In Break" | "On Route" | "Off Duty";
//   image: string;
//   location?: string;
//   specialization?: string;
//   phone?: string;
//   email?: string;
// }

// const drivers: DriverProps[] = [
//   {
//     name: "James Carter",
//     trips: 156,
//     rating: 4.9,
//     status: "Available",
//     image: "https://i.pravatar.cc/150?img=1",
//     location: "123 Main St, Los Angeles, CA",
//     specialization: "Large animals, Climate-controlled transport",
//     phone: "+1 (555) 123-4567",
//     email: "james.carter@example.com",
//   },
//   {
//     name: "Olivia Bennett",
//     trips: 120,
//     rating: 4.9,
//     status: "In Break",
//     image: "https://i.pravatar.cc/150?img=2",
//     location: "456 Oak Ave, San Francisco, CA",
//     specialization: "Small animals, Medical transport",
//     phone: "+1 (555) 234-5678",
//     email: "olivia.bennett@example.com",
//   },
//   {
//     name: "Ethan Ramirez",
//     trips: 84,
//     rating: 4.7,
//     status: "On Route",
//     image: "https://i.pravatar.cc/150?img=5",
//     location: "789 Pine Rd, San Diego, CA",
//     specialization: "Long-distance transport, Bonded pairs",
//     phone: "+1 (555) 345-6789",
//     email: "ethan.ramirez@example.com",
//   },
//   {
//     name: "Sophia Nguyen",
//     trips: 140,
//     rating: 4.8,
//     status: "On Route",
//     image: "https://i.pravatar.cc/150?img=7",
//     location: "321 Elm St, Sacramento, CA",
//     specialization: "Exotic animals, Emergency transport",
//     phone: "+1 (555) 456-7890",
//     email: "sophia.nguyen@example.com",
//   },
//   {
//     name: "Liam Thompson",
//     trips: 40,
//     rating: 4.7,
//     status: "Available",
//     image: "https://i.pravatar.cc/150?img=8",
//     location: "654 Maple Dr, Fresno, CA",
//     specialization: "New driver, General transport",
//     phone: "+1 (555) 567-8901",
//     email: "liam.thompson@example.com",
//   },
//   {
//     name: "Isabella Brooks",
//     trips: 160,
//     rating: 4.6,
//     status: "On Route",
//     image: "https://i.pravatar.cc/150?img=10",
//     location: "987 Cedar Ln, Oakland, CA",
//     specialization: "Senior animals, Special needs transport",
//     phone: "+1 (555) 678-9012",
//     email: "isabella.brooks@example.com",
//   },
//   {
//     name: "Noah Patel",
//     trips: 80,
//     rating: 4.5,
//     status: "Off Duty",
//     image: "https://i.pravatar.cc/150?img=11",
//     location: "147 Birch Blvd, San Jose, CA",
//     specialization: "Multi-animal transport, Crate training",
//     phone: "+1 (555) 789-0123",
//     email: "noah.patel@example.com",
//   },
//   {
//     name: "Mason Rivera",
//     trips: 120,
//     rating: 4.9,
//     status: "In Break",
//     image: "https://i.pravatar.cc/150?img=12",
//     location: "258 Spruce Way, Long Beach, CA",
//     specialization: "Large breed dogs, Temperature control",
//     phone: "+1 (555) 890-1234",
//     email: "mason.rivera@example.com",
//   },
//   {
//     name: "Ava Collins",
//     trips: 220,
//     rating: 4.9,
//     status: "On Route",
//     image: "https://i.pravatar.cc/150?img=3",
//     location: "369 Willow Ct, Bakersfield, CA",
//     specialization: "High-priority transports, Time-sensitive",
//     phone: "+1 (555) 901-2345",
//     email: "ava.collins@example.com",
//   },
//   {
//     name: "Arfin Mia",
//     trips: 320,
//     rating: 4.9,
//     status: "On Route",
//     image: "https://i.pravatar.cc/150?img=8",
//     location: "741 Redwood Rd, Santa Ana, CA",
//     specialization: "VIP animal transport, Luxury vehicles",
//     phone: "+1 (555) 012-3456",
//     email: "arfin.mia@example.com",
//   },
//   {
//     name: "Fatima Adon",
//     trips: 150,
//     rating: 4.8,
//     status: "On Route",
//     image: "https://i.pravatar.cc/150?img=3",
//     location: "852 Sequoia Ave, Anaheim, CA",
//     specialization: "Feline transport, Quiet environment expert",
//     phone: "+1 (555) 111-2222",
//     email: "fatima.adon@example.com",
//   },
//   {
//     name: "Michael Rivera",
//     trips: 120,
//     rating: 4.9,
//     status: "In Break",
//     image: "https://i.pravatar.cc/150?img=12",
//     location: "963 Magnolia St, Riverside, CA",
//     specialization: "Reptile transport, Climate control specialist",
//     phone: "+1 (555) 222-3333",
//     email: "michael.rivera@example.com",
//   },
// ];

// const DriverList = () => {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//       {drivers.map((driver) => (
//         <DriverCard
//           key={`${driver.name}-${driver.phone}`}
//           name={driver.name}
//           trips={driver.trips}
//           rating={driver.rating}
//           status={driver.status}
//           image={driver.image}
//           location={driver.location || "Location not specified"}
//           specialization={driver.specialization || "General animal transport"}
//           phone={driver.phone || "+1 (555) 000-0000"}
//           email={driver.email || "driver@example.com"}
//         />
//       ))}
//     </div>
//   );
// };

// export default DriverList;
