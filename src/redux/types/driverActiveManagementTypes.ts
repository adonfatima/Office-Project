/* eslint-disable @typescript-eslint/no-explicit-any */
export interface TransportRoute {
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
}

export interface TransportAnimal {
  id: string;
  name: string;
  species: string;
  breed: string;
  gender: string;
  status: string;
}

export interface TransportDriver {
  id: string;
  name: string;
  email: string;
  profilePictureUrl: string | null;
  phone: string;
  vehicleType: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
}

export interface TransportShelter {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  description: string | null;
  logoUrl: string | null;
}

export interface TimelineItem {
  status: string;
  note: string;
  latitude: number;
  longitude: number;
  changedAt: string;
}

export interface TransportDetails {
  id: string;
  transportNote: string;
  priority: string;
  status: string;
  vetClearanceRequired: boolean;
  vetClearanceType: string;
  animal: TransportAnimal;
  bondedPair: any | null;
  driver: TransportDriver;
  vet: any | null;
  shelter: TransportShelter;
  route: TransportRoute;
  timeline: TimelineItem[];
  transportDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActiveTransport {
  id: string;
  animalName: string;
  pickUpLocation: string;
  dropOffLocation: string;
  priority: string;
  transportNote: string;
  status: string;
  transportDate: string;
}

export interface ActiveTransportsResponse {
  success: boolean;
  message: string;
  data: ActiveTransport[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface TransportDetailsResponse {
  success: boolean;
  message: string;
  data: TransportDetails;
}

export interface ActiveTransportFilters {
  page?: number;
  limit?: number;
  search?: string;
  dateFilter?: string;
  priority?: string;
  distance?: string;
}

export interface ActiveTransportState {
  transports: ActiveTransport[];
  selectedTransport: TransportDetails | null;
  loading: boolean;
  error: string | null;
  filters: ActiveTransportFilters;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    limit: number;
  };
}