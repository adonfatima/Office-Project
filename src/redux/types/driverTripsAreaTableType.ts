/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/features/driverTripsAreaTable/driverTripsAreaTableType.ts
export interface Trip {
  id: string;
  animalName: string;
  pickUpLocation: string;
  dropOffLocation: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  transportNote: string;
  status: string;
  transportDate: string;
}

export interface SingleTrip {
  id: string;
  transportNote: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: string;
  vetClearanceRequired: boolean;
  vetClearanceType: string;
  animal: {
    id: string;
    name: string;
    species: string;
    breed: string;
    gender: string;
    status: string;
  };
  bondedPair: {
    id: string;
    name: string;
    species: string;
    breed: string;
    gender: string;
    status: string;
  };
  driver: any | null;
  vet: {
    id: string;
    name: string;
    email: string;
    profilePictureUrl: string | null;
    phone: string | null;
    license: string | null;
    description: string | null;
  };
  shelter: {
    id: string;
    name: string;
    address: string | null;
    phone: string | null;
    description: string | null;
    logoUrl: string | null;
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

export interface TripsResponse {
  success: boolean;
  message: string;
  data: Trip[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface SingleTripResponse {
  success: boolean;
  message: string;
  data: SingleTrip;
}

export interface TripFilters {
  radiusKm: number;
  priority: string;
  dateFilter?: string;
  search?: string;
  page: number;
  limit: number;
}

export interface LocationData {
  latitude: number;
  longitude: number;
}