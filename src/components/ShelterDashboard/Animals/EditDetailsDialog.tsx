/* eslint-disable @typescript-eslint/no-explicit-any */
import { useUpdateAnimalMutation } from '@/redux/features/driver/shelter/shelterAnimalApi';
import { Animal, AnimalGender, AnimalSpecies } from '@/redux/types/shelterAnimalTypes';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

interface EditDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  animal: Animal | null;
  onSave: () => void;
}

interface FormData {
  name: string;
  species: AnimalSpecies;
  age: string;
  gender: AnimalGender;
  breed: string;
  weight: string;
  color: string;
  specialNeeds: string;
  medicalNotes: string;
  behaviorNotes: string;
  image: File | null;
}

const createAnimalFormData = (data: {
  name: string;
  species: AnimalSpecies;
  age?: number;
  gender: AnimalGender;
  breed: string;
  weight?: number;
  color: string;
  specialNeeds: string;
  medicalNotes: string;
  behaviorNotes: string;
  image: File | null;
}) => {
  const formData = new FormData();
  
  formData.append('name', data.name);
  formData.append('species', data.species);
  if (data.age) formData.append('age', data.age.toString());
  formData.append('gender', data.gender);
  formData.append('breed', data.breed);
  if (data.weight) formData.append('weight', data.weight.toString());
  if (data.color) formData.append('color', data.color);
  if (data.specialNeeds) formData.append('specialNeeds', data.specialNeeds);
  if (data.medicalNotes) formData.append('medicalNotes', data.medicalNotes);
  if (data.behaviorNotes) formData.append('behaviorNotes', data.behaviorNotes);
  if (data.image) formData.append('image', data.image);
  
  return formData;
};

const EditDetailsDialog = ({ isOpen, onClose, animal, onSave }: EditDetailsDialogProps) => {
  const [updateAnimal, { isLoading }] = useUpdateAnimalMutation();
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    species: 'DOG',
    age: '',
    gender: 'MALE',
    breed: '',
    weight: '',
    color: '',
    specialNeeds: '',
    medicalNotes: '',
    behaviorNotes: '',
    image: null
  });

  const [speciesDropdownOpen, setSpeciesDropdownOpen] = useState(false);
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);

  // Update form data when animal prop changes
  useEffect(() => {
    if (animal) {
      setFormData({
        name: animal.name || '',
        species: (animal.species || 'DOG') as AnimalSpecies,
        age: animal.age?.toString() || '',
        gender: (animal.gender || 'MALE') as AnimalGender,
        breed: animal.breed || '',
        weight: animal.weight?.toString() || '',
        color: animal.color || '',
        specialNeeds: animal.specialNeeds || '',
        medicalNotes: animal.medicalNotes || '',
        behaviorNotes: animal.behaviorNotes || '',
        image: null
      });
    }
  }, [animal]);

  if (!isOpen && !showSuccessDialog) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({
        ...prev,
        image: e.target.files![0]
      }));
    }
  };

  const handleSpeciesSelect = (species: AnimalSpecies) => {
    setFormData(prev => ({ ...prev, species }));
    setSpeciesDropdownOpen(false);
  };

  const handleGenderSelect = (gender: AnimalGender) => {
    setFormData(prev => ({ ...prev, gender }));
    setGenderDropdownOpen(false);
  };

  const handleSubmit = async () => {
    if (!animal) return;

    // Validation
    if (!formData.name.trim()) {
      toast.error("Animal name is required");
      return;
    }
    if (!formData.breed.trim()) {
      toast.error("Breed is required");
      return;
    }
    if (!formData.age || Number(formData.age) <= 0) {
      toast.error("Valid age is required");
      return;
    }

    try {
      const formDataToSend = createAnimalFormData({
        ...formData,
        age: formData.age ? Number(formData.age) : undefined,
        weight: formData.weight ? Number(formData.weight) : undefined,
      });

      await updateAnimal({
        id: animal.id,
        formData: formDataToSend
      }).unwrap();

      toast.success("Animal updated successfully");
      setShowSuccessDialog(true);
      onSave();
    } catch (error: any) {
      const errorMessage = error?.data?.message || "Failed to update animal";
      toast.error(errorMessage);
      console.error("Update error:", error);
    }
  };

  const handleBackToList = () => {
    setShowSuccessDialog(false);
    onClose();
  };

  const handleClose = () => {
    setSpeciesDropdownOpen(false);
    setGenderDropdownOpen(false);
    onClose();
  };

  // Success Dialog
  if (showSuccessDialog) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 relative animate-fadeIn">
          <button 
            onClick={handleBackToList}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close dialog"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Animal Details Updated Successfully!
            </h2>
            <p className="text-gray-600 mb-8">
              The changes have been saved to the system.
            </p>

            <button
              onClick={handleBackToList}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Back to Animal List
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!animal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Edit Animal Information</h2>
            <p className="text-sm text-gray-500 mt-1">Update details for {animal.name}</p>
          </div>
          <button 
            onClick={handleClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close dialog"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Current Image */}
          {animal.imageUrl && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-2">Current Image</label>
              <img
                src={animal.imageUrl}
                alt={animal.name}
                className="w-32 h-32 rounded-lg object-cover border-2 border-gray-200"
              />
            </div>
          )}

          {/* Image Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Update Image (Optional)
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer"
              />
              {formData.image && (
                <p className="mt-2 text-sm text-gray-600">
                  New image selected: {formData.image.name}
                </p>
              )}
            </div>
          </div>

          {/* Two Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Animal Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Animal Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Max, Luna"
                required
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Species */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Species <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => setSpeciesDropdownOpen(!speciesDropdownOpen)}
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left flex items-center justify-between text-sm"
              >
                <span className="text-gray-700">{formData.species}</span>
                <svg 
                  className={`w-5 h-5 text-gray-400 transition-transform ${speciesDropdownOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {speciesDropdownOpen && (
                <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {(['DOG', 'CAT'] as AnimalSpecies[]).map((species) => (
                    <button
                      key={species}
                      type="button"
                      onClick={() => handleSpeciesSelect(species)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg text-gray-700 transition-colors"
                    >
                      {species}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Age (years) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g. 3"
                min="0"
                step="1"
                required
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Gender */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Gender <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => setGenderDropdownOpen(!genderDropdownOpen)}
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left flex items-center justify-between text-sm"
              >
                <span className="text-gray-700">{formData.gender}</span>
                <svg 
                  className={`w-5 h-5 text-gray-400 transition-transform ${genderDropdownOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {genderDropdownOpen && (
                <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {(['MALE', 'FEMALE'] as AnimalGender[]).map((gender) => (
                    <button
                      key={gender}
                      type="button"
                      onClick={() => handleGenderSelect(gender)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg text-gray-700 transition-colors"
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Breed */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Breed <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="breed"
                value={formData.breed}
                onChange={handleChange}
                placeholder="e.g. Golden Retriever"
                required
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Weight */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                placeholder="e.g. 15.5"
                min="0"
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Color */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Color
              </label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Brown"
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Special Needs */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Special Needs
              </label>
              <input
                type="text"
                name="specialNeeds"
                value={formData.specialNeeds}
                onChange={handleChange}
                placeholder="e.g. Requires daily medication"
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Medical Notes */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Medical Notes
              </label>
              <textarea
                name="medicalNotes"
                value={formData.medicalNotes}
                onChange={handleChange}
                placeholder="e.g. Vaccinated for rabies, up to date on shots"
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400 resize-none"
              />
            </div>

            {/* Behavior Notes */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Behavior Notes
              </label>
              <textarea
                name="behaviorNotes"
                value={formData.behaviorNotes}
                onChange={handleChange}
                placeholder="e.g. Very friendly with children, gets along well with other dogs"
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 placeholder-gray-400 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
          <button 
            type="button"
            onClick={handleClose} 
            disabled={isLoading}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button 
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || !formData.name || !formData.breed || !formData.age}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Saving...
              </span>
            ) : (
              'Save Details'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditDetailsDialog;


// import { useState } from 'react';
// import { Animal, FormData } from "@/redux/features/shelter/shelterAnimalTypes";

// interface EditDetailsDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   animal: Animal | null;
//   onSave: (formData: FormData) => void;
// }

// const EditDetailsDialog = ({ isOpen, onClose, animal, onSave }: EditDetailsDialogProps) => {
//   const [formData, setFormData] = useState<FormData>({
//     name: animal?.name || '',
//     species: animal?.species || '',
//     age: animal?.age || '',
//     gender: animal?.gender || 'Male',
//     breed: animal?.breed || '',
//     weight: animal?.weight ? `${animal.weight} kg` : '45 lbs',
//     color: animal?.color || 'Golden',
//     intakeDate: '2025-09-15',
//     behavioralNote: animal?.behaviorNotes || 'Well-behaved, house-trained, responds to basic commands',
//     medicalNeeds: animal?.medicalNotes || 'Vaccinations due',
//     location: animal?.location || ''
//   });

//   const [speciesDropdownOpen, setSpeciesDropdownOpen] = useState(false);
//   const [showSuccessDialog, setShowSuccessDialog] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = () => {
//     onSave(formData);
//     setShowSuccessDialog(true);
//   };

//   const handleBackToList = () => {
//     setShowSuccessDialog(false);
//     onClose();
//   };

//   if (!isOpen && !showSuccessDialog) return null;

//   // Success Dialog
//   if (showSuccessDialog) {
//     return (
//       <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
//         <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 relative">
//           <button 
//             onClick={handleBackToList}
//             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
          
//           <div className="flex flex-col items-center text-center">
//             {/* Success Icon */}
//             <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6 relative">
//               <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>

//             <h2 className="text-xl font-semibold text-gray-900 mb-8">
//               Animal Details Updated Successfully!
//             </h2>

//             <button
//               onClick={handleBackToList}
//               className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer"
//             >
//               Back to Animal List
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Main Edit Form Dialog
//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-start justify-between p-6">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-900">Edit Animal Information</h2>
//             <p className="text-sm text-gray-500 mt-1">Update details for {animal?.name}</p>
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
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Animal Name <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Species */}
//             <div className="relative">
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Species <span className="text-red-500">*</span>
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setSpeciesDropdownOpen(!speciesDropdownOpen)}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left flex items-center justify-between text-sm text-gray-700"
//               >
//                 <span>{formData.species}</span>
//                 <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                 </svg>
//               </button>
//               {speciesDropdownOpen && (
//                 <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
//                   {['DOG', 'CAT', 'RABBIT', 'BIRD', 'OTHER'].map((species) => (
//                     <button
//                       key={species}
//                       onClick={() => {
//                         setFormData(prev => ({ ...prev, species }));
//                         setSpeciesDropdownOpen(false);
//                       }}
//                       className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
//                     >
//                       {species}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Age */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Age <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="age"
//                 value={formData.age}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//                 placeholder="e.g. 3 Years"
//               />
//             </div>

//             {/* Gender */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 cursor-pointer"
//               >
//                 <option value="MALE">Male</option>
//                 <option value="FEMALE">Female</option>
//               </select>
//             </div>

//             {/* Breed */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Breed <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="breed"
//                 value={formData.breed}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Weight */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Weight <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="weight"
//                 value={formData.weight}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//                 placeholder="e.g. 15.5 kg"
//               />
//             </div>

//             {/* Color */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Color <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="color"
//                 value={formData.color}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Intake Date */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Intake Date <span className="text-red-500">*</span>
//               </label>
//               <div className="relative">
//                 <input
//                   type="date"
//                   name="intakeDate"
//                   value={formData.intakeDate}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 cursor-pointer"
//                 />
//               </div>
//             </div>

//             {/* Behaviour Note */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Behaviour Note <span className="text-red-500">*</span>
//               </label>
//               <textarea
//                 name="behavioralNote"
//                 value={formData.behavioralNote}
//                 onChange={handleChange}
//                 rows={3}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 resize-none"
//               />
//             </div>

//             {/* Medical Needs */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Medical Needs <span className="text-red-500">*</span>
//               </label>
//               <textarea
//                 name="medicalNeeds"
//                 value={formData.medicalNeeds}
//                 onChange={handleChange}
//                 rows={3}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 resize-none"
//               />
//             </div>

//             {/* Location - Full Width */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Location <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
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
//             onClick={handleSubmit} 
//             className="flex-1 px-8 py-3.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
//           >
//             Save Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EditDetailsDialog;








// import { useState } from 'react';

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

// interface EditDetailsDialogProps {
//   isOpen: boolean;
//   onClose: () => void;
//   animal: Animal | null;
//   onSave: (formData: FormData) => void;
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

// const EditDetailsDialog = ({ isOpen, onClose, animal, onSave }: EditDetailsDialogProps) => {
//   const [formData, setFormData] = useState<FormData>({
//     name: animal?.name || '',
//     species: animal?.species || '',
//     age: animal?.age || '',
//     gender: 'Male',
//     breed: animal?.breed || '',
//     weight: '45 lbs',
//     color: 'Golden',
//     intakeDate: '2025-09-15',
//     behavioralNote: 'Well-behaved, house-trained, responds to basic commands',
//     medicalNeeds: 'Vaccinations due',
//     location: animal?.location || ''
//   });

//   const [speciesDropdownOpen, setSpeciesDropdownOpen] = useState(false);
//   const [showSuccessDialog, setShowSuccessDialog] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = () => {
//     onSave(formData);
//     setShowSuccessDialog(true);
//   };

//   const handleBackToList = () => {
//     setShowSuccessDialog(false);
//     onClose();
//   };

//   if (!isOpen && !showSuccessDialog) return null;

//   // Success Dialog
//   if (showSuccessDialog) {
//     return (
//       <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
//         <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 relative">
//           <button 
//             onClick={handleBackToList}
//             className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
          
//           <div className="flex flex-col items-center text-center">
//             {/* Success Icon */}
//             <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6 relative">
//               <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>

//             <h2 className="text-xl font-semibold text-gray-900 mb-8">
//               Animal Details Updated Successfully!
//             </h2>

//             <button
//               onClick={handleBackToList}
//               className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer"
//             >
//               Back to Animal List
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Main Edit Form Dialog
//   return (
//     <div className="fixed inset-0 bg-black/50 backdrop-blur-[0.2px] bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex items-start justify-between p-6">
//           <div>
//             <h2 className="text-xl font-semibold text-gray-900">Edit Animal Information</h2>
//             <p className="text-sm text-gray-500 mt-1">Update details for {animal?.name}</p>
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
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Animal Name <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Species */}
//             <div className="relative">
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Species <span className="text-red-500">*</span>
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setSpeciesDropdownOpen(!speciesDropdownOpen)}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-left flex items-center justify-between text-sm text-gray-700"
//               >
//                 <span>{formData.species}</span>
//                 <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                 </svg>
//               </button>
//               {speciesDropdownOpen && (
//                 <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
//                   {['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'].map((species) => (
//                     <button
//                       key={species}
//                       onClick={() => {
//                         setFormData(prev => ({ ...prev, species }));
//                         setSpeciesDropdownOpen(false);
//                       }}
//                       className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
//                     >
//                       {species}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Age */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Age <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="age"
//                 value={formData.age}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Gender */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 cursor-pointer"
//               >
//                 <option>Male</option>
//                 <option>Female</option>
//               </select>
//             </div>

//             {/* Breed */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Breed <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="breed"
//                 value={formData.breed}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Weight */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Weight <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="weight"
//                 value={formData.weight}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Color */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Color <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="color"
//                 value={formData.color}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
//             </div>

//             {/* Intake Date */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Intake Date <span className="text-red-500">*</span>
//               </label>
//               <div className="relative">
//                 <input
//                   type="date"
//                   name="intakeDate"
//                   value={formData.intakeDate}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 cursor-pointer"
//                 />
//               </div>
//             </div>

//             {/* Behaviour Note */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Behaviour Note <span className="text-red-500">*</span>
//               </label>
//               <textarea
//                 name="behavioralNote"
//                 value={formData.behavioralNote}
//                 onChange={handleChange}
//                 rows={3}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 resize-none"
//               />
//             </div>

//             {/* Medical Needs */}
//             <div>
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Medical Needs <span className="text-red-500">*</span>
//               </label>
//               <textarea
//                 name="medicalNeeds"
//                 value={formData.medicalNeeds}
//                 onChange={handleChange}
//                 rows={3}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 resize-none"
//               />
//             </div>

//             {/* Location - Full Width */}
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-900 mb-2">
//                 Location <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700"
//               />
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
//             onClick={handleSubmit} 
//             className="flex-1 px-8 py-3.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
//           >
//             Save Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EditDetailsDialog;