/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCreateAnimalMutation } from '@/redux/features/driver/shelter/shelterAnimalApi';
import { AnimalGender, AnimalSpecies } from '@/redux/types/shelterAnimalTypes';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

interface AddNewAnimalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: () => void;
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

const AddNewAnimalDialog = ({ isOpen, onClose, onAdd }: AddNewAnimalDialogProps) => {
  const [createAnimal, { isLoading }] = useCreateAnimalMutation();
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  
  const initialFormData: FormData = {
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
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [speciesDropdownOpen, setSpeciesDropdownOpen] = useState(false);
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);

  if (!isOpen && !showSuccessDialog) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

      await createAnimal(formDataToSend).unwrap();

      toast.success("Animal added successfully");
      setShowSuccessDialog(true);
      onAdd();
      
      // Reset form
      setFormData(initialFormData);
    } catch (error: any) {
      const errorMessage = error?.data?.message || "Failed to add animal";
      toast.error(errorMessage);
      console.error("Add error:", error);
    }
  };

  const handleBackToList = () => {
    setShowSuccessDialog(false);
    onClose();
  };

  const handleClose = () => {
    setFormData(initialFormData);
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
              New Animal Added Successfully!
            </h2>
            <p className="text-gray-600 mb-8">
              The animal has been added to your shelter system.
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

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleClose}
              className="text-gray-600 hover:text-gray-800 transition-colors"
              aria-label="Go back"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Add New Animal</h2>
              <p className="text-sm text-gray-500 mt-0.5">Enter the details of the animal to add them to the system</p>
            </div>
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

        {/* Form Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Image Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Animal Image (Optional)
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
                  Selected: {formData.image.name}
                </p>
              )}
            </div>
          </div>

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
                onChange={handleInputChange}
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
                onChange={handleInputChange}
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
                onChange={handleInputChange}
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
                onChange={handleInputChange}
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
                onChange={handleInputChange}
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
                onChange={handleInputChange}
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
                onChange={handleInputChange}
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
                onChange={handleInputChange}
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
                Adding...
              </span>
            ) : (
              'Add Animal'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewAnimalDialog;
