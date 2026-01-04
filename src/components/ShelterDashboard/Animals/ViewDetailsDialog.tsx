import { Animal, AnimalStatus } from "@/redux/types/shelterAnimalTypes";

/* ================================
   Helpers (required in this file)
================================ */

const formatAnimalAge = (age?: number | string) => {
  if (age === undefined || age === null) return "N/A";

  if (typeof age === "number") {
    return age === 1 ? "1 Year" : `${age} Years`;
  }

  return age;
};

const getStatusDisplayText = (status?: AnimalStatus) => {
  if (!status) return "N/A";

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

/* ================================
   Component
================================ */

interface ViewDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  animal: Animal | null;
  onEdit: () => void;
}

const ViewDetailsDialog = ({
  isOpen,
  onClose,
  animal,
  onEdit,
}: ViewDetailsDialogProps) => {
  if (!isOpen || !animal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between p-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Animal Details</h2>
            <p className="text-sm text-gray-500 mt-1">
              View animal information in details
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image */}
          {animal.imageUrl && (
            <div className="mb-6 flex justify-center">
              <img
                src={animal.imageUrl}
                alt={animal.name}
                className="w-48 h-48 rounded-xl object-cover"
              />
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Animal Name
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{animal.name}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Species
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{animal.species}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Age
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  {formatAnimalAge(animal.age)}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Gender
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{animal.gender}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Breed
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{animal.breed}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Weight
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{animal.weight} kg</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Color
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{animal.color}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Status
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  {getStatusDisplayText(animal.status)}
                </p>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Special Needs
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  {animal.specialNeeds}
                </p>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Medical Notes
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  {animal.medicalNotes}
                </p>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Behavior Notes
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  {animal.behaviorNotes}
                </p>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Shelter
              </label>
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  {animal.shelter?.name || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 p-6">
          <button
            onClick={onClose}
            className="flex-1 px-8 py-3.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={onEdit}
            className="flex-1 px-8 py-3.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            Edit Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewDetailsDialog;

// import { Animal } from "@/redux/types/shelterAnimalTypes";


// interface ViewDetailsDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   animal: Animal | null;
//   onEdit: () => void;
// }

// const ViewDetailsDialog = ({ isOpen, onClose, animal, onEdit }: ViewDetailsDialogProps) => {
//   if (!isOpen || !animal) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-start justify-between p-6">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-900">Animal Details</h2>
//             <p className="text-sm text-gray-500 mt-1">View animal information in details</p>
//           </div>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           {/* Animal Image */}
//           {animal.imageUrl && (
//             <div className="mb-6 flex justify-center">
//               <img
//                 src={animal.imageUrl}
//                 alt={animal.name}
//                 className="w-48 h-48 rounded-xl object-cover"
//               />
//             </div>
//           )}

//           {/* Two Column Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Animal Name */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Animal Name</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.name}</p>
//               </div>
//             </div>

//             {/* Species */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Species</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.species}</p>
//               </div>
//             </div>

//             {/* Age */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Age</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{formatAnimalAge(animal.age)}</p>
//               </div>
//             </div>

//             {/* Gender */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Gender</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.gender}</p>
//               </div>
//             </div>

//             {/* Breed */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Breed</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.breed}</p>
//               </div>
//             </div>

//             {/* Weight */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Weight</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.weight} kg</p>
//               </div>
//             </div>

//             {/* Color */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Color</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.color}</p>
//               </div>
//             </div>

//             {/* Status */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Status</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{getStatusDisplayText(animal.status)}</p>
//               </div>
//             </div>

//             {/* Special Needs */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">Special Needs</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.specialNeeds}</p>
//               </div>
//             </div>

//             {/* Medical Notes */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">Medical Notes</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.medicalNotes}</p>
//               </div>
//             </div>

//             {/* Behavior Notes */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">Behavior Notes</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.behaviorNotes}</p>
//               </div>
//             </div>

//             {/* Shelter Name */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">Shelter</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.shelter?.name || "N/A"}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between gap-3 p-6">
//           <button 
//             onClick={onClose} 
//             className="flex-1 px-8 py-3.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors cursor-pointer"
//           >
//             Close
//           </button>
//           <button 
//             onClick={onEdit} 
//             className="flex-1 px-8 py-3.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer flex items-center justify-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//             </svg>
//             Edit Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDetailsDialog;

// import { Animal } from "@/redux/features/shelter/shelterAnimalTypes";
// interface ViewDetailsDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   animal: Animal | null;
//   onEdit: () => void;
// }

// const ViewDetailsDialog = ({ isOpen, onClose, animal, onEdit }: ViewDetailsDialogProps) => {
//   if (!isOpen || !animal) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-start justify-between p-6">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-900">Animal Details</h2>
//             <p className="text-sm text-gray-500 mt-1">View animal information in details</p>
//           </div>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           {/* Two Column Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Animal Name */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Animal Name</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.name}</p>
//               </div>
//             </div>

//             {/* Species */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Species</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.species}</p>
//               </div>
//             </div>

//             {/* Age */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Age</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.age}</p>
//               </div>
//             </div>

//             {/* Gender */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Gender</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.gender || 'Male'}</p>
//               </div>
//             </div>

//             {/* Breed */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Breed</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.breed}</p>
//               </div>
//             </div>

//             {/* Weight */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Weight</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.weight ? `${animal.weight} kg` : '45 lbs'}</p>
//               </div>
//             </div>

//             {/* Color */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Color</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.color || 'Golden'}</p>
//               </div>
//             </div>

//             {/* Intake Date */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Intake Date</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">2025-09-15</p>
//               </div>
//             </div>

//             {/* Behaviour Note */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Behaviour Note</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.behaviorNotes || 'Well-behaved, house-trained, responds to basic commands'}</p>
//               </div>
//             </div>

//             {/* Medical Needs */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Medical Needs</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.medicalNotes || 'Vaccinations due'}</p>
//               </div>
//             </div>

//             {/* Location - Full Width */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">Location</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal.location}</p>
//               </div>
//             </div>
//           </div>

//           {/* Vaccine History */}
//           <div className="mt-8">
//             <h3 className="text-sm font-semibold text-gray-900 mb-4">Vaccine History</h3>
//             <div className="space-y-3">
//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-0">
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Rabbies</p>
//                   <p className="text-xs text-gray-500 mt-0.5">Last: 2025-09-20</p>
//                 </div>
//                 <p className="text-xs text-blue-600 font-medium">Next Due: 2026-09-20</p>
//               </div>
//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">DHPP/FVRCP</p>
//                   <p className="text-xs text-gray-500 mt-0.5">Last: 2025-09-20</p>
//                 </div>
//                 <p className="text-xs text-blue-600 font-medium">Next Due: 2026-09-20</p>
//               </div>
//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Bordetella</p>
//                   <p className="text-xs text-gray-500 mt-0.5">Last: 2025-09-20</p>
//                 </div>
//                 <p className="text-xs text-blue-600 font-medium">Next Due: 2026-09-20</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between gap-3 p-6">
//           <button 
//             onClick={onClose} 
//             className="flex-1 px-8 py-3.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors cursor-pointer"
//           >
//             Close
//           </button>
//           <button 
//             onClick={onEdit} 
//             className="flex-1 px-8 py-3.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer flex items-center justify-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//             </svg>
//             Edit Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDetailsDialog;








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

// interface ViewDetailsDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   animal: Animal | null;
//   onEdit: () => void;
// }

// const ViewDetailsDialog = ({ isOpen, onClose, animal, onEdit }: ViewDetailsDialogProps) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-start justify-between p-6">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-900">Animal Details</h2>
//             <p className="text-sm text-gray-500 mt-1">View animal information in details</p>
//           </div>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           {/* Two Column Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Animal Name */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Animal Name</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal?.name}</p>
//               </div>
//             </div>

//             {/* Species */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Species</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal?.species}</p>
//               </div>
//             </div>

//             {/* Age */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Age</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal?.age}</p>
//               </div>
//             </div>

//             {/* Gender */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Gender</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">Male</p>
//               </div>
//             </div>

//             {/* Breed */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Breed</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal?.breed}</p>
//               </div>
//             </div>

//             {/* Weight */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Weight</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">45 lbs</p>
//               </div>
//             </div>

//             {/* Color */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Color</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">Golden</p>
//               </div>
//             </div>

//             {/* Intake Date */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Intake Date</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">2025-09-15</p>
//               </div>
//             </div>

//             {/* Behaviour Note */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Behaviour Note</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">Well-behaved, house-trained, responds to basic commands</p>
//               </div>
//             </div>

//             {/* Medical Needs */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">Medical Needs</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">Vaccinations due</p>
//               </div>
//             </div>

//             {/* Location - Full Width */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">Location</label>
//               <div className="px-4 py-3 bg-gray-50 rounded-lg border-0">
//                 <p className="text-sm text-gray-700">{animal?.location}</p>
//               </div>
//             </div>
//           </div>

//           {/* Vaccine History */}
//           <div className="mt-8">
//             <h3 className="text-sm font-semibold text-gray-900 mb-4">Vaccine History</h3>
//             <div className="space-y-3">
//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-0">
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Rabbies</p>
//                   <p className="text-xs text-gray-500 mt-0.5">Last: 2025-09-20</p>
//                 </div>
//                 <p className="text-xs text-blue-600 font-medium">Next Due: 2026-09-20</p>
//               </div>
//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">DHPP/FVRCP</p>
//                   <p className="text-xs text-gray-500 mt-0.5">Last: 2025-09-20</p>
//                 </div>
//                 <p className="text-xs text-blue-600 font-medium">Next Due: 2026-09-20</p>
//               </div>
//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Bordetella</p>
//                   <p className="text-xs text-gray-500 mt-0.5">Last: 2025-09-20</p>
//                 </div>
//                 <p className="text-xs text-blue-600 font-medium">Next Due: 2026-09-20</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between gap-3 p-6">
//           <button 
//             onClick={onClose} 
//             className="flex-1 px-8 py-3.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors cursor-pointer"
//           >
//             Close
//           </button>
//           <button 
//             onClick={onEdit} 
//             className="flex-1 px-8 py-3.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer flex items-center justify-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//             </svg>
//             Edit Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDetailsDialog;