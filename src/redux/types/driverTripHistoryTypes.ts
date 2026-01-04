/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/types/driverTripHistoryTypes.ts
export type TransportPriority = 'HIGH' | 'MEDIUM' | 'LOW';
export type TransportStatus = 'PENDING' | 'ACCEPTED' | 'IN_TRANSIT' | 'COMPLETED' | 'CANCELLED';

export interface TimelineEntry {
  status: string;
  note: string;
  latitude: number;
  longitude: number;
  changedAt: string;
}

export interface Location {
  location: string;
  latitude: number;
  longitude: number;
}

export interface Animal {
  id: string;
  name: string;
  species: string;
  breed: string;
  gender: string;
  status: string;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  profilePictureUrl: string | null;
  phone: string;
  vehicleType: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
}

export interface Vet {
  id: string;
  name: string;
  email: string;
  profilePictureUrl: string | null;
  phone: string;
  license: string;
  description: string;
}

export interface Shelter {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  description: string | null;
  logoUrl: string | null;
}

export interface Route {
  from: Location;
  to: Location;
}

export interface TransportDetail {
  id: string;
  transportNote: string;
  priority: TransportPriority;
  status: TransportStatus;
  vetClearanceRequired: boolean;
  vetClearanceType: string;
  animal: Animal;
  bondedPair: any | null;
  driver: Driver;
  vet: Vet;
  shelter: Shelter;
  route: Route;
  timeline: TimelineEntry[];
  transportDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransportHistoryItem {
  id: string;
  animalName: string;
  pickUpLocation: string;
  dropOffLocation: string;
  priority: TransportPriority;
  transportNote: string;
  status: TransportStatus;
  transportDate: string;
  animalSpecies: string;
}

export interface Metadata {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface TransportHistoryResponse {
  success: boolean;
  message: string;
  data: TransportHistoryItem[];
  metadata: Metadata;
}

export interface SingleTransportResponse {
  success: boolean;
  message: string;
  data: TransportDetail;
}

export interface TransportHistoryParams {
  page?: number;
  limit?: number;
  priority?: TransportPriority;
  status?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  dateFilter?: string;
}