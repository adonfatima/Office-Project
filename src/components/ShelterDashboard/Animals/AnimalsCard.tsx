import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

import AddNewAnimalDialog from "./AddNewAnimalDialog";
import ViewDetailsDialog from "./ViewDetailsDialog";
import EditDetailsDialog from "./EditDetailsDialog";
import DeleteConfirmationDialog from "@/components/SuperAdmin/SuperSettings/DeleteConfirmationDialog";

import { Animal, AnimalStatus } from "@/redux/types/shelterAnimalTypes";
import {
  useDeleteAnimalMutation,
  useGetAnimalsQuery,
} from "@/redux/features/driver/shelter/shelterAnimalApi";

/* =========================
   Helper Functions
========================= */

const getStatusDisplayText = (status?: AnimalStatus | "ALL") => {
  if (!status || status === "ALL") return "All Status";

  switch (status) {
    case "AT_SHELTER":
      return "At Shelter";
    case "IN_TRANSIT":
      return "In Transit";
    case "ADOPTED":
      return "Adopted";
    case "PENDING":
      return "Pending";
    default:
      return status;
  }
};

const getStatusColor = (status?: AnimalStatus) => {
  switch (status) {
    case "AT_SHELTER":
      return "bg-green-50 text-green-600";
    case "IN_TRANSIT":
      return "bg-blue-50 text-blue-600";
    case "ADOPTED":
      return "bg-purple-50 text-purple-600";
    case "PENDING":
      return "bg-yellow-50 text-yellow-600";
    default:
      return "bg-gray-50 text-gray-600";
  }
};

const formatAnimalAge = (age?: number | string) => {
  if (age === undefined || age === null) return "N/A";
  if (typeof age === "number") return age === 1 ? "1 Years" : `${age} Years`;
  return age;
};

/* =========================
   Component
========================= */

const AnimalsCard = () => {
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<AnimalStatus | "ALL">(
    "ALL"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const [filters, setFilters] = useState({
    page: 1,
    limit: 8,
    search: "",
    status: undefined as AnimalStatus | undefined,
  });

  const { data, isLoading, isError, refetch } = useGetAnimalsQuery(filters);
  const [deleteAnimal] = useDeleteAnimalMutation();

  const animals = data?.data ?? [];
  const totalCount = data?.metadata?.total ?? 0;
  console.log(totalCount);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, search: searchQuery, page: 1 }));
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleDelete = async () => {
    if (!selectedAnimal) return;

    try {
      await deleteAnimal(selectedAnimal.id).unwrap();
      toast.success("Animal deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedAnimal(null);
      refetch();
    } catch {
      toast.error("Failed to delete animal");
    }
  };

  const statusOptions: (AnimalStatus | "ALL")[] = [
    "ALL",
    "AT_SHELTER",
    "IN_TRANSIT",
    "ADOPTED",
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center ">
        <div className="animate-spin h-10 w-10 border-b-2 border-blue-600 rounded-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-red-600 0">
        <p>Failed to load animals</p>
        <button
          onClick={refetch}
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      {/* Header Section */}
      <div className="mb-5">
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">
              Animal Information
            </h1>{" "}
            <br />
            <p className="text-sm text-gray-500 mt-0.5">
              Manage all animals in the system
            </p>
          </div>

          <div className="flex gap-3 flex-wrap items-center">
            <div className="relative">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Animals..."
                className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <svg
                className="absolute right-3 top-2.5 w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <div className="relative">
              <button
                onClick={() => setStatusDropdownOpen((v) => !v)}
                className="px-4 py-2 border border-gray-300 rounded-md bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2"
              >
                {getStatusDisplayText(selectedStatus)}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {statusDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setSelectedStatus(status);
                        setFilters((p) => ({
                          ...p,
                          status: status === "ALL" ? undefined : status,
                          page: 1,
                        }));
                        setStatusDropdownOpen(false);
                      }}
                      className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-md last:rounded-b-md"
                    >
                      {getStatusDisplayText(status)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setAddDialogOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add New Animal
            </button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {animals.map((animal) => (
          <div
            key={animal.id}
            className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Card Header with Image and Name */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-start gap-3">
                <img
                  src={animal.imageUrl || "https://via.placeholder.com/80"}
                  alt={animal.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-900 text-base truncate">
                      {animal.name}
                    </h3>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap ${getStatusColor(
                        animal.status
                      )}`}
                    >
                      {getStatusDisplayText(animal.status)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">{animal.id}</p>
                </div>
              </div>
            </div>

            {/* Card Details */}
            <div className="p-4 bg-gray-50">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <div>
                  <p className="text-gray-500 text-xs mb-1">Species</p>
                  <p className="text-gray-900 font-medium">{animal.species}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">Age</p>
                  <p className="text-gray-900 font-medium">
                    {formatAnimalAge(animal.age)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">Breed</p>
                  <p className="text-gray-900 font-medium">
                    {animal.breed || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">Location</p>
                  <p className="text-gray-900 font-medium">
                    {animal.location || "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Actions */}
            <div className="px-4 sm:px-5 pb-4 sm:pb-5 flex gap-3">
              <button
                onClick={() => {
                  setSelectedAnimal(animal);
                  setViewDialogOpen(true);
                }}
                className="flex-1 bg-[#0250A9] text-white py-3 rounded-lg text-sm font-medium hover:bg-[#013d85] transition-colors cursor-pointer"
              >
                View Details
              </button>
              <button
                onClick={() => {
                  setSelectedAnimal(animal);
                  setEditDialogOpen(true);
                }}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors cursor-pointer bg-[#EEF3FE]"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {animals.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No animals found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by adding a new animal.
          </p>
        </div>
      )}

      {/* Dialogs */}
      <ViewDetailsDialog
        isOpen={viewDialogOpen}
        animal={selectedAnimal}
        onClose={() => setViewDialogOpen(false)}
        onEdit={() => {
          setViewDialogOpen(false);
          setEditDialogOpen(true);
        }}
      />

      <EditDetailsDialog
        isOpen={editDialogOpen}
        animal={selectedAnimal}
        onClose={() => setEditDialogOpen(false)}
        onSave={refetch}
      />

      <AddNewAnimalDialog
        isOpen={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        onAdd={refetch}
      />

      <DeleteConfirmationDialog
        isOpen={deleteDialogOpen}
        animalName={selectedAnimal?.name || ""}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default AnimalsCard;

// import { useState } from "react";
// import AddNewAnimalDialog from "./AddNewAnimalDialog";
// import ViewDetailsDialog from "./ViewDetailsDialog";
// import EditDetailsDialog from "./EditDetailsDialog";
// import { useGetShelterAnimalsQuery } from '@/redux/features/shelter/shelterAnimalApi';
// import { useCreateAnimalMutation } from '@/redux/features/shelter/shelterAnimalApi';
// import { useUpdateAnimalMutation } from '@/redux/features/shelter/shelterAnimalApi';
// import { useDeleteAnimalMutation } from '@/redux/features/shelter/shelterAnimalApi';
// import { setFilters, setSelectedAnimal } from "@/redux/features/driver/shelter/shelterAnimalSlice";
// import { AddAnimalFormData } from "@/redux/types/shelterAnimalTypes";

// // Type definitions
// interface Animal {
//   id: number;
//   name: string;
//   age: string;
//   species: string;
//   breed: string;
//   location: string;
//   status: string;
//   image: string;
// }

// interface FormData {
//   name: string;
//   species: string;
//   age: string;
//   gender: string;
//   breed: string;
//   weight: string;
//   color: string;
//   intakeDate: string;
//   behavioralNote: string;
//   medicalNeeds: string;
//   location: string;
// }

// interface AddAnimalFormData {
//   name: string;
//   species: string;
//   age: string;
//   gender: string;
//   breed: string;
//   weight: string;
//   color: string;
//   location: string;
//   medicalNeeds: string;
//   behaviorNote: string;
// }

// const AnimalsCard = () => {
//   const [viewDialogOpen, setViewDialogOpen] = useState(false);
//   const [editDialogOpen, setEditDialogOpen] = useState(false);
//   const [addDialogOpen, setAddDialogOpen] = useState(false);
//   const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
//   const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
//   const [selectedStatus, setSelectedStatus] = useState("All Status");

//   const animals: Animal[] = [
//     {
//       id: 1,
//       name: "Max",
//       age: "3 Years",
//       species: "Dog",
//       breed: "Golden Retriever",
//       location: "Valley Animal Hospital",
//       status: "In Transit",
//       image:
//         "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=400&fit=crop",
//     },
//     {
//       id: 2,
//       name: "Buddy",
//       age: "1 Years",
//       species: "Cat",
//       breed: "Domestic Short Hair",
//       location: "Valley Animal Hospital",
//       status: "Adopted",
//       image:
//         "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop",
//     },
//     {
//       id: 3,
//       name: "Charlie",
//       age: "3 Years",
//       species: "Dog",
//       breed: "Golden Retriever",
//       location: "Valley Animal Hospital",
//       status: "In Transit",
//       image:
//         "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
//     },
//     {
//       id: 4,
//       name: "Daisy",
//       age: "1 Years",
//       species: "Dog",
//       breed: "Beagle",
//       location: "Valley Animal Hospital",
//       status: "At Shelter",
//       image:
//         "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=400&fit=crop",
//     },
//     {
//       id: 5,
//       name: "Bella",
//       age: "2-3 Years",
//       species: "Cat",
//       breed: "Dutch Rabbit",
//       location: "Valley Animal Hospital",
//       status: "In Transit",
//       image:
//         "https://images.unsplash.com/photo-1573865526739-10c1d3a1f0cc?w=400&h=400&fit=crop",
//     },
//     {
//       id: 6,
//       name: "Rocky",
//       age: "3 Years",
//       species: "Dog",
//       breed: "Golden Retriever",
//       location: "Valley Animal Hospital",
//       status: "At Shelter",
//       image:
//         "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop",
//     },
//     {
//       id: 7,
//       name: "Whiskers",
//       age: "3 Years",
//       species: "Dog",
//       breed: "Golden Retriever",
//       location: "Valley Animal Hospital",
//       status: "At Shelter",
//       image:
//         "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
//     },
//     {
//       id: 8,
//       name: "Milo",
//       age: "3 Years",
//       species: "Dog",
//       breed: "Golden Retriever",
//       location: "Valley Animal Hospital",
//       status: "At Shelter",
//       image:
//         "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop",
//     },
//   ];

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "In Transit":
//         return "bg-blue-100 text-blue-700";
//       case "Adopted":
//         return "bg-purple-100 text-purple-700";
//       case "At Shelter":
//         return "bg-green-100 text-green-700";
//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   const handleViewDetails = (animal: Animal) => {
//     setSelectedAnimal(animal);
//     setViewDialogOpen(true);
//   };

//   const handleEditFromView = () => {
//     setViewDialogOpen(false);
//     setEditDialogOpen(true);
//   };

//   const handleEditDirect = (animal: Animal) => {
//     setSelectedAnimal(animal);
//     setEditDialogOpen(true);
//   };

//   const handleSave = (formData: FormData) => {
//     console.log("Saving data:", formData);
//   };

//   const handleAddAnimal = (formData: AddAnimalFormData) => {
//     console.log("Adding new animal:", formData);
//     // Your logic to add the animal here
//   };

//   const handleStatusSelect = (status: string) => {
//     setSelectedStatus(status);
//     setStatusDropdownOpen(false);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <div className="bg-gray-50 ">
//         <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4 sm:mb-6">
//           <div>
//             <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
//               Animal information
//             </h1>
//             <p className="text-sm text-gray-500 mt-1">
//               Manage all animals in the system
//             </p>
//           </div>
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search Animals..."
//                   className="w-full sm:w-64 pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                 />
//                 <svg
//                   className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                   />
//                 </svg>
//               </div>
//               <div className="relative">
//                 <button
//                   onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
//                   className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer bg-white w-full sm:w-auto"
//                 >
//                   <span>{selectedStatus}</span>
//                   <svg
//                     className="w-4 h-4"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 9l-7 7-7-7"
//                     />
//                   </svg>
//                 </button>

//                 {statusDropdownOpen && (
//                   <div className="absolute top-full mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
//                     <button
//                       onClick={() => handleStatusSelect("All Status")}
//                       className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 first:rounded-t-lg cursor-pointer"
//                     >
//                       All Status
//                     </button>
//                     <button
//                       onClick={() => handleStatusSelect("Adopted")}
//                       className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 cursor-pointer"
//                     >
//                       Adopted
//                     </button>
//                     <button
//                       onClick={() => handleStatusSelect("In Transit")}
//                       className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 cursor-pointer"
//                     >
//                       In Transit
//                     </button>
//                     <button
//                       onClick={() => handleStatusSelect("At Shelter")}
//                       className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 last:rounded-b-lg cursor-pointer"
//                     >
//                       At Shelter
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//             <button
//               onClick={() => setAddDialogOpen(true)}
//               className="bg-blue-600 text-white px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 text-sm font-medium cursor-pointer"
//             >
//               <span className="text-xl">+</span>
//               Add New Animal
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Animals Grid */}
//       <div className="">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
//           {animals.map((animal) => (
//             <div
//               key={animal.id}
//               className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
//             >
//               {/* Card Header */}
//               <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5">
//                 <img
//                   src={animal.image}
//                   alt={animal.name}
//                   className="w-20 h-20 sm:w-[120px] sm:h-[120px] rounded-xl object-cover flex-shrink-0"
//                 />
//                 <div className="flex-1 min-w-0">
//                   <div className="flex items-center justify-between gap-2">
//                     <h3 className="text-base sm:text-lg font-semibold text-gray-800 truncate">
//                       {animal.name}
//                     </h3>
//                     <span
//                       className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(
//                         animal.status
//                       )}`}
//                     >
//                       {animal.status}
//                     </span>
//                   </div>
//                   <p className="text-sm text-gray-500 mt-1">A-00{animal.id}</p>
//                 </div>
//               </div>

//               {/* Card Body */}
//               <div className="p-4 sm:p-5 space-y-3 bg-[#F0F8FF] rounded-lg mx-4 sm:mx-5 my-3">
//                 <div className="grid grid-cols-2 gap-x-3 sm:gap-x-4 gap-y-3">
//                   <div>
//                     <p className="text-xs text-gray-500 mb-1">Species</p>
//                     <p className="text-sm font-medium text-gray-800 truncate">
//                       {animal.species}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500 mb-1">Age</p>
//                     <p className="text-sm font-medium text-gray-800 truncate">
//                       {animal.age}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500 mb-1">Breed</p>
//                     <p className="text-sm font-medium text-gray-800 truncate">
//                       {animal.breed}
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500 mb-1">Location</p>
//                     <p className="text-sm font-medium text-gray-800 truncate">
//                       {animal.location}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Card Footer */}
//               <div className="px-4 sm:px-5 pb-4 sm:pb-5 flex gap-3">
//                 <button
//                   onClick={() => handleViewDetails(animal)}
//                   className="flex-1 bg-[#0250A9] text-white py-3 rounded-lg text-sm font-medium hover:bg-[#013d85] transition-colors cursor-pointer"
//                 >
//                   View Details
//                 </button>
//                 <button
//                   onClick={() => handleEditDirect(animal)}
//                   className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors cursor-pointer bg-[#EEF3FE]"
//                 >
//                   Edit
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Dialogs */}
//       <ViewDetailsDialog
//         isOpen={viewDialogOpen}
//         onClose={() => setViewDialogOpen(false)}
//         animal={selectedAnimal}
//         onEdit={handleEditFromView}
//       />

//       <EditDetailsDialog
//         isOpen={editDialogOpen}
//         onClose={() => setEditDialogOpen(false)}
//         animal={selectedAnimal}
//         onSave={handleSave}
//       />

//       <AddNewAnimalDialog
//         isOpen={addDialogOpen}
//         onClose={() => setAddDialogOpen(false)}
//         onAdd={handleAddAnimal}
//       />
//     </div>
//   );
// };

// export default AnimalsCard;
