// Add this driver interface matching the API response
export interface ApprovedDriver {
  driverId: string;  // Note: This is driverId, not id
  userId: string;
  userName: string;
  userEmail: string;
  userRole: string;
  profilePictureUrl: string | null;
  userPhone: string;
  state: string;
  address: string;
  vehicleType: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
  previousExperience: string;
  startTime: string;
  endTime: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
  needsDriverLicense: boolean;
  driverLicense: {
    type: string;
    id: string | null;
    url: string | null;
    status: string;
    uploadedAt?: string;
    documentType?: string;
  };
  needsVehicleRegistration: boolean;
  vehicleRegistration: {
    type: string;
    id: string | null;
    url: string | null;
    status: string;
  };
  needsTransportCertificate: boolean;
  transportCertificate: {
    type: string;
    id: string | null;
    url: string | null;
    status: string;
    uploadedAt?: string;
    documentType?: string;
  };
}

export interface ApprovedDriversResponse {
  success: boolean;
  message: string;
  data: ApprovedDriver[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

// Update the Driver interface for compatibility
export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleType?: string;
  vehicleCapacity?: number;
  rating?: number;
  status?: string;
  driver: ApprovedDriver;
}










// Base types from Swagger API
export interface Transport {
  id: string;
  animalName: string;
  bondedPairName: string | null;
  from: string;
  to: string;
  driverName: string | null;
  driverPhone: string | null;
  vetName: string | null;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  vetClearanceRequired: boolean;
  transportDate: string;
  shelterName: string | null;
}

export interface Animal {
  id: string;
  name: string;
  species: 'DOG' | 'CAT' | 'OTHER';
  breed: string;
  gender: 'MALE' | 'FEMALE';
  status: 'AT_SHELTER' | 'IN_TRANSIT' | 'ADOPTED';
  age?: number;
  weight?: number;
  color?: string;
  specialNeeds?: string;
  medicalNotes?: string;
  behaviorNotes?: string;
  imageUrl?: string;
}

export interface Vet {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  license: string | null;
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicleType?: string;
  vehicleCapacity?: number;
  rating?: number;
}

export interface TransportDetails {
  id: string;
  transportNote: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  vetClearanceRequired: boolean;
  vetClearanceType: string;
  animal: Animal;
  bondedPair: Animal | null;
  driver: Driver | null;
  vet: Vet | null;
  shelter: {
    id: string;
    name: string;
    address: string | null;
    phone: string | null;
  };
  route: {
    from: {
      location: string;
      latitude: number;
      longitude: number;
    };
    to: {
      location: string;
      latitude: number;
      longitude: number;
    };
  };
  timeline: Array<{
    status: string;
    note: string;
    latitude: number;
    longitude: number;
    changedAt: string;
  }>;
  transportDate: string;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ActiveTransportsResponse {
  success: boolean;
  message: string;
  data: Transport[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface SingleTransportResponse {
  success: boolean;
  message: string;
  data: TransportDetails;
}

export interface DeleteTransportResponse {
  success: boolean;
  message: string;
  data: null;
}

export interface CreateTransportRequest {
  transportNote: string;
  priorityLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  pickUpLocation: string;
  pickUpLatitude: number;
  pickUpLongitude: number;
  dropOffLocation: string;
  dropOffLatitude: number;
  dropOffLongitude: number;
  transPortDate: string;
  animalId: string;
  isBondedPair: boolean;
  bondedPairId?: string | null; // Changed to allow null
  vetId?: string | null; // Changed to allow null
  driverId?: string | null; // Changed to allow null
  vetClearanceType: 'Health' | 'Vaccination' | 'Both' | 'No';
  // Remove specialInstructions and dropOffShelterId as they're not in API
}

export interface CreateTransportResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    transportNote: string;
    priorityLevel: string;
    pickUpLocation: string;
    pickUpLatitude: number;
    pickUpLongitude: number;
    dropOffLocation: string;
    dropOffLatitude: number;
    dropOffLongitude: number;
    transPortDate: string;
    animalId: string;
    isBondedPair: boolean;
    bondedPairId: string | null;
    vetId: string | null;
    driverId: string | null;
    shelterId: string;
    isVetClearanceRequired: boolean;
    vetClearanceType: string;
    status: 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
    paymentMode: string;
    paymentEnabled: boolean;
    createdAt: string;
    updatedAt: string;
    acceptedAt: string | null;
  };
}

// Add this interface for API error response
export interface ApiErrorResponse {
  success: boolean;
  message: string | string[];
  data?: {
    message: string[];
    error: string;
    statusCode: number;
  };
}
// export interface CreateTransportRequest {
//   transportNote: string;
//   priorityLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
//   pickUpLocation: string;
//   pickUpLatitude: number;
//   pickUpLongitude: number;
//   dropOffLocation: string;
//   dropOffLatitude: number;
//   dropOffLongitude: number;
//   transPortDate: string;
//   animalId: string;
//   isBondedPair: boolean;
//   bondedPairId?: string;
//   vetId?: string;
//   driverId?: string;
//   vetClearanceType: 'Health' | 'Vaccination' | 'Both' | 'No';
// }

// export interface CreateTransportResponse {
//   success: boolean;
//   message: string;
//   data: {
//     id: string;
//     transportNote: string;
//     priorityLevel: string;
//     pickUpLocation: string;
//     pickUpLatitude: number;
//     pickUpLongitude: number;
//     dropOffLocation: string;
//     dropOffLatitude: number;
//     dropOffLongitude: number;
//     transPortDate: string;
//     animalId: string;
//     isBondedPair: boolean;
//     bondedPairId: string | null;
//     vetId: string | null;
//     driverId: string | null;
//     shelterId: string;
//     isVetClearanceRequired: boolean;
//     vetClearanceType: string;
//     status: 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
//     paymentMode: string;
//     paymentEnabled: boolean;
//     createdAt: string;
//     updatedAt: string;
//     acceptedAt: string | null;
//   };
// }

export interface AnimalsAtShelterResponse {
  success: boolean;
  message: string;
  data: Animal[];
}

export interface ApprovedVetsResponse {
  success: boolean;
  message: string;
  data: Vet[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

// Filter Types
export interface TransportFilters {
  page: number;
  limit: number;
  search: string;
  dateFilter: 'TODAY' | 'YESTERDAY' | 'THIS_WEEK' | 'THIS_MONTH' | 'LAST_WEEK' | 'LAST_MONTH' | 'CUSTOM' | 'ALL';
}

// Slice State Type
export interface ActiveTripsState {
  transports: Transport[];
  transportDetails: TransportDetails | null;
  animals: Animal[];
  vets: Vet[];
  filters: TransportFilters;
  loading: boolean;
  error: string | null;
  success: boolean;
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  } | null;
}