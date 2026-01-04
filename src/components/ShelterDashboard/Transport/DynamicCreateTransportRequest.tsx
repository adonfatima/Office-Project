/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, ChangeEvent, useEffect } from "react";
import { ArrowLeft, AlertCircle } from "lucide-react";

// Component splits
import AnimalInfoCard from "./components/AnimalInfoCard";
import TransportDetailsCard from "./components/TransportDetailsCard";
import DriverAssignCard from "./components/DriverAssignCard";
import PriorityLevelCard from "./components/PriorityLevelCard";
import VetClearanceCard from "./components/VetClearanceCard";
import TransportNotesCard from "./components/TransportNotesCard";
import SubmitCard from "./components/SubmitCard";
import LoadingScreen from "./components/LoadingScreen";
import SuccessScreen from "./components/SuccessScreen";
import {
  useCreateTransportMutation,
  useGetAnimalsAtShelterQuery,
  useGetApprovedVetsQuery,
  useGetApprovedDriversQuery, // Update this import
} from "@/redux/features/shelter/selActiveTableApi";
import {
  Animal,
  CreateTransportRequest,
  Vet,
  ApprovedDriver, // Import the new type
} from "@/redux/types/selActiveTableTypes";

interface FormData {
  transportNote: string;
  priorityLevel: "LOW" | "MEDIUM" | "HIGH";
  pickUpLocation: string;
  pickUpLatitude: number;
  pickUpLongitude: number;
  dropOffLocation: string;
  dropOffLatitude: number;
  dropOffLongitude: number;
  transPortDate: string;
  animalId: string;
  isBondedPair: boolean;
  vetClearanceType: "Health" | "Vaccination" | "Both" | "No";
  bondedPairId?: string | null;
  vetId?: string | null;
  driverId?: string | null;
  specialInstructions?: string;
}

interface Props {
  animals?: Animal[];
  vets?: Vet[];
  drivers?: ApprovedDriver[];
  onClose: () => void;
}

const DEFAULT_COORDINATES = {
  pickUp: {
    latitude: 40.7128,
    longitude: -74.006,
    location: "123 Main Street, NYC, NY 10001",
  },
  dropOff: {
    latitude: 40.73061,
    longitude: -73.935242,
    location: "456 Shelter Road, Brooklyn, NY 11201",
  },
};

const DynamicCreateTransportRequest: React.FC<Props> = ({
  animals: propAnimals = [],
  vets: propVets = [],
  drivers: propDrivers = [],
  onClose,
}) => {
  // Fetch animals from API if not provided
  const { data: animalsData, isLoading: animalsLoading } =
    useGetAnimalsAtShelterQuery({
      search: "",
      limit: 100,
    });

  // Fetch vets from API if not provided
  const { data: vetsData, isLoading: vetsLoading } = useGetApprovedVetsQuery({
    page: 1,
    limit: 50,
    search: "",
  });

  // Fetch approved drivers from API - UPDATED
  const {
    data: driversData,
    isLoading: driversLoading,
    error: driversError,
  } = useGetApprovedDriversQuery({
    page: 1,
    limit: 50,
    search: "",
  });
  console.log(driversError);
  // Use props or API data
  const animals =
    propAnimals.length > 0 ? propAnimals : animalsData?.data || [];
  const vets = propVets.length > 0 ? propVets : vetsData?.data || [];
  const drivers =
    propDrivers.length > 0 ? propDrivers : driversData?.data || [];

  const [formData, setFormData] = useState<FormData>({
    transportNote: "",
    priorityLevel: "MEDIUM",
    pickUpLocation: DEFAULT_COORDINATES.pickUp.location,
    pickUpLatitude: DEFAULT_COORDINATES.pickUp.latitude,
    pickUpLongitude: DEFAULT_COORDINATES.pickUp.longitude,
    dropOffLocation: "",
    dropOffLatitude: 0,
    dropOffLongitude: 0,
    transPortDate: "",
    animalId: "",
    isBondedPair: false,
    vetClearanceType: "No",
    bondedPairId: null,
    vetId: null,
    driverId: null,
    specialInstructions: "",
  });

  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [selectedBondedAnimal, setSelectedBondedAnimal] =
    useState<Animal | null>(null);
  const [selectedVet, setSelectedVet] = useState<Vet | null>(null);
  const [selectedDriver, setSelectedDriver] = useState<ApprovedDriver | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [showVetList, setShowVetList] = useState(false);
  const [showDriverList, setShowDriverList] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdTransportId, setCreatedTransportId] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // RTK Query mutation for creating transport
  const [
    createTransport,
    { isLoading: isSubmitting, isSuccess, data: createdTransport, error },
  ] = useCreateTransportMutation();

  const availableBondedAnimals = animals.filter(
    (animal) =>
      animal.id !== formData.animalId && animal.status === "AT_SHELTER"
  );
  console.log(
    setSearchTerm,
    showVetList,
    setShowVetList,
    showDriverList,
    error
  );
  // Update form when animal is selected
  useEffect(() => {
    if (selectedAnimal) {
      const note = `Transporting ${selectedAnimal.name} (${selectedAnimal.breed}, ${selectedAnimal.gender}). `;
      const specialNeeds = selectedAnimal.specialNeeds
        ? `Special needs: ${selectedAnimal.specialNeeds}. `
        : "";
      const medicalNotes = selectedAnimal.medicalNotes
        ? `Medical notes: ${selectedAnimal.medicalNotes}. `
        : "";
      const behaviorNotes = selectedAnimal.behaviorNotes
        ? `Behavior: ${selectedAnimal.behaviorNotes}. `
        : "";

      setFormData((prev) => ({
        ...prev,
        transportNote: note + specialNeeds + medicalNotes + behaviorNotes,
      }));
    }
  }, [selectedAnimal]);

  // Handle successful transport creation
  useEffect(() => {
    if (isSuccess && createdTransport) {
      setCreatedTransportId(createdTransport.data.id);
      setSuccess(true);

      // Auto-close after 3 seconds
      setTimeout(() => {
        onClose();
      }, 3000);
    }
  }, [isSuccess, createdTransport, onClose]);

  // Handle form input changes
  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));

      // Clear bonded pair if unchecked
      if (name === "isBondedPair" && !checked) {
        setSelectedBondedAnimal(null);
        setFormData((prev) => ({ ...prev, bondedPairId: null }));
      }
    } else if (type === "number") {
      setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (name === "animalId") {
      const animal = animals.find((a) => a.id === value) || null;
      setSelectedAnimal(animal);
    }

    if (name === "bondedPairId") {
      const animal = animals.find((a) => a.id === value) || null;
      setSelectedBondedAnimal(animal);
      setFormData((prev) => ({
        ...prev,
        bondedPairId: value ? value : null,
      }));
    }

    if (name === "vetId") {
      const vet = vets.find((v) => v.id === value) || null;
      setSelectedVet(vet);
      setFormData((prev) => ({
        ...prev,
        vetId: value ? value : null,
      }));
    }

    if (name === "driverId") {
      setFormData((prev) => ({
        ...prev,
        driverId: value ? value : null,
      }));
    }
  };

  // Handle place selection from autocomplete
  const handlePickPlace = (place: {
    description: string;
    lat: number;
    lng: number;
  }) => {
    setFormData((prev) => ({
      ...prev,
      pickUpLocation: place.description,
      pickUpLatitude: place.lat,
      pickUpLongitude: place.lng,
    }));
  };

  const handleDropPlace = (place: {
    description: string;
    lat: number;
    lng: number;
  }) => {
    setFormData((prev) => ({
      ...prev,
      dropOffLocation: place.description,
      dropOffLatitude: place.lat,
      dropOffLongitude: place.lng,
    }));
  };

  const handleSelectDriver = (driver: ApprovedDriver) => {
    setSelectedDriver(driver);
    setFormData((prev) => ({ ...prev, driverId: driver.driverId }));
    setShowDriverList(false);
  };
  console.log(handleSelectDriver);
  const validateForm = (): boolean => {
    const errors: string[] = [];

    if (!formData.animalId) errors.push("Please select an animal");
    if (!formData.transportNote.trim())
      errors.push("Please provide transport notes");
    if (!formData.transPortDate) errors.push("Please select transport date");
    if (!formData.pickUpLocation.trim())
      errors.push("Please provide pick-up location");
    if (!formData.dropOffLocation.trim())
      errors.push("Please provide drop-off location");

    // Validate bonded pair if selected
    if (formData.isBondedPair && !formData.bondedPairId) {
      errors.push("Please select bonded animal for bonded pair");
    }

    // Validate driver exists if selected
    if (
      formData.driverId &&
      !drivers.find((d) => d.driverId === formData.driverId)
    ) {
      errors.push("Selected driver not found in available drivers");
    }

    if (errors.length > 0) {
      setErrorMessage(errors.join(", "));
      return false;
    }

    setErrorMessage(null);
    return true;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "URGENT":
        return "bg-red-100 text-red-700 border-red-300";
      case "HIGH":
        return "bg-orange-100 text-orange-700 border-orange-300";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "LOW":
        return "bg-green-100 text-green-700 border-green-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getVetClearanceColor = (type: string) => {
    switch (type) {
      case "Health":
        return "bg-green-100 text-green-700 border-green-300";
      case "Vaccination":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "Both":
        return "bg-purple-100 text-purple-700 border-purple-300";
      case "No":
        return "bg-gray-100 text-gray-700 border-gray-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      // Prepare API request data
      const transportRequest: CreateTransportRequest = {
        transportNote: formData.transportNote,
        priorityLevel: formData.priorityLevel,
        pickUpLocation: formData.pickUpLocation,
        pickUpLatitude: formData.pickUpLatitude,
        pickUpLongitude: formData.pickUpLongitude,
        dropOffLocation: formData.dropOffLocation,
        dropOffLatitude:
          formData.dropOffLatitude || DEFAULT_COORDINATES.dropOff.latitude,
        dropOffLongitude:
          formData.dropOffLongitude || DEFAULT_COORDINATES.dropOff.longitude,
        transPortDate: new Date(formData.transPortDate).toISOString(),
        animalId: formData.animalId,
        isBondedPair: formData.isBondedPair,
        vetClearanceType: formData.vetClearanceType,
        bondedPairId: formData.bondedPairId || undefined,
        vetId: formData.vetId || undefined,
        driverId: formData.driverId || undefined,
      };

      console.log("Submitting transport request:", transportRequest);
      console.log("Selected driver ID:", formData.driverId);
      console.log(
        "Available drivers:",
        drivers.map((d) => ({ id: d.driverId, name: d.userName }))
      );

      // Call API
      const result = await createTransport(transportRequest).unwrap();
      console.log("Transport created successfully:", result);
    } catch (error: any) {
      console.error("Error creating transport:", error);

      // Extract error message from response
      if (error?.data?.message) {
        const errorMsg = Array.isArray(error.data.message)
          ? error.data.message.join(", ")
          : error.data.message;
        setErrorMessage(`Failed to create transport: ${errorMsg}`);
      } else if (error?.data?.data?.message) {
        const errorMsg = Array.isArray(error.data.data.message)
          ? error.data.data.message.join(", ")
          : error.data.data.message;
        setErrorMessage(`Failed to create transport: ${errorMsg}`);
      } else if (error?.error) {
        setErrorMessage(`Failed to create transport: ${error.error}`);
      } else {
        setErrorMessage(
          "Failed to create transport request. Please try again."
        );
      }
    }
  };

  const filteredVets = vets.filter(
    (vet) =>
      vet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vet.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );
  console.log(filteredVets, filteredDrivers);
  const getAnimalStatusColor = (status: string) => {
    switch (status) {
      case "AT_SHELTER":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "IN_TRANSIT":
        return "text-purple-600 bg-purple-50 border-purple-200";
      case "ADOPTED":
        return "text-green-600 bg-green-50 border-green-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  // Helper function to format date for datetime-local input
  const formatDateForInput = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  if (animalsLoading || vetsLoading || driversLoading) {
    return <LoadingScreen />;
  }

  if (success) {
    return (
      <SuccessScreen
        createdTransportId={createdTransportId}
        selectedAnimal={selectedAnimal}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="text-gray-600 hover:text-gray-900 transition-colors p-2 hover:bg-gray-100 rounded-lg"
                type="button"
                aria-label="Go back"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Create New Transport Request
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Schedule animal transport with complete details
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {errorMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
              <p className="text-sm text-red-800">{errorMessage}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Animal Information Card */}
              <AnimalInfoCard
                animals={animals}
                formData={formData}
                handleInputChange={handleInputChange}
                availableBondedAnimals={availableBondedAnimals}
                selectedAnimal={selectedAnimal}
                selectedBondedAnimal={selectedBondedAnimal}
                getAnimalStatusColor={getAnimalStatusColor}
                isSubmitting={isSubmitting}
              />

              {/* Transport Details Card */}
              <TransportDetailsCard
                formData={formData}
                handleInputChange={handleInputChange}
                isSubmitting={isSubmitting}
                formatDateForInput={formatDateForInput}
                onPickPlace={handlePickPlace}
                onDropPlace={handleDropPlace}
              />

              {/* Submit Card */}
              <SubmitCard isSubmitting={isSubmitting} onClose={onClose} />
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Driver Assignment Card */}
              <DriverAssignCard
                drivers={drivers}
                formData={formData}
                handleInputChange={handleInputChange}
                selectedDriver={selectedDriver}
                isSubmitting={isSubmitting}
              />

              {/* Priority Level Card */}
              <PriorityLevelCard
                formData={formData}
                handleInputChange={handleInputChange}
                isSubmitting={isSubmitting}
                getPriorityColor={getPriorityColor}
              />

              {/* Veterinary Clearance Card */}
              <VetClearanceCard
                vets={vets}
                formData={formData}
                handleInputChange={handleInputChange}
                selectedVet={selectedVet}
                isSubmitting={isSubmitting}
                getVetClearanceColor={getVetClearanceColor}
              />

              {/* Transport Notes Card */}
              <TransportNotesCard
                formData={formData}
                handleInputChange={handleInputChange}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        </main>
      </form>
    </div>
  );
};

export default DynamicCreateTransportRequest;
