/* eslint-disable @typescript-eslint/no-explicit-any */
export type TransportPriority = 'HIGH' | 'MEDIUM' | 'LOW'

export type TransportStatus =
  | 'PENDING'
  | 'ASSIGNED'
  | 'IN_TRANSIT'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'SCHEDULED'
  | 'READY_FOR_PICKUP'

export type TransportVetClearanceType = 'Health' | 'Vaccination' | 'Both' | 'No'
export type AnimalSpecies = 'DOG' | 'CAT' | 'BIRD' | 'RABBIT' | 'OTHER'
export type AnimalGender = 'MALE' | 'FEMALE' | 'UNKNOWN'

export interface Animal {
  id: string
  name: string
  species: AnimalSpecies
  breed: string
  gender: AnimalGender
  age: number
  weight: number
  specialNeeds: string[]
  medicalNotes: string
  status: string
  medicalConditions: string[]
  transportRequirements: string[]
  isAvailableForTransport: boolean
  bondedPairName?: string
}

export interface Location {
  location: string
  latitude: number
  longitude: number
  name?: string
  phone?: string
  email?: string
}

export interface Route {
  from: Location
  to: Location
}

export interface TimelineEntry {
  status: TransportStatus
  note: string
  latitude: number
  longitude: number
  changedAt: string
  changedBy: string
}

export interface Shelter {
  id: string
  name: string
  address: string
  phone: string
  email: string
  description: string
  logoUrl: string | null
}

export interface Veterinarian {
  id: string
  name: string
  clinic: string
  phone: string
  email: string
  specialization: string[]
  isAvailable: boolean
}

export interface Driver {
  id: string
  name: string
  phone: string
  email: string
  vehicleType: string
  licensePlate: string
  rating: number
  vehicle: string
  experience: number
  isAvailable: boolean
}

export interface Transport {
  id: string
  animalName: string
  bondedPairName: string | null
  from: string
  to: string
  driverName: string | null
  driverPhone: string | null
  vetName: string | null
  priority: TransportPriority
  status: TransportStatus
  vetClearanceRequired: boolean
  transportDate: string
  shelterName: string | null
  estimatedDuration: number
  distance: number
}

export interface TransportDetails {
  id: string
  transportNote: string
  priority: TransportPriority
  status: TransportStatus
  vetClearanceRequired: boolean
  vetClearanceType: TransportVetClearanceType
  animal: Animal
  bondedPair: Animal | null
  driver: Driver | null
  vet: Veterinarian | null
  shelter: Shelter
  route: Route
  specialInstructions: string
  paymentMode: string
  paymentEnabled: boolean
  note: string
  timeline: TimelineEntry[]
  transportDate: string
  estimatedArrival: string
  actualArrival: string | null
  createdAt: string
  updatedAt: string
  handlerNotes: string[]
}

// Request Types
export interface CreateTransportRequest {
  transportNote: string
  priorityLevel: TransportPriority
  pickUpLocation: string
  pickUpLatitude: number
  pickUpLongitude: number
  dropOffLocation: string
  dropOffLatitude: number
  dropOffLongitude: number
  transPortDate: string
  animalId: string
  isVetClearanceRequired?: boolean
  isBondedPair: boolean

  bondedPairId?: string | null
  vetId?: string | null
  vetClearanceType: TransportVetClearanceType
  paymentMode?: string
  paymentEnabled?: boolean
  specialInstructions?: string
}

export interface StatusUpdateRequest {
  id: string
  status: TransportStatus
  note?: string
  latitude?: number
  longitude?: number
}

export interface TransportFilters {
  page?: number
  limit?: number
  search?: string
  dateFilter?: string
  status?: TransportStatus
  priority?: TransportPriority
  fromDate?: string
  toDate?: string
  animalId?: string
  driverId?: string
}

// Response Types
export interface BaseResponse {
  success: boolean
  message: string
}

export interface TransportsResponse extends BaseResponse {
  data: Transport[]
  metadata: {
    page: number
    limit: number
    total: number
    totalPage: number
  }
}

export interface TransportResponse extends BaseResponse {
  data: TransportDetails
}

export interface CreateTransportResponse extends BaseResponse {
  data: {
    id: string
    transportNote: string
    priorityLevel: TransportPriority
    pickUpLocation: string
    pickUpLatitude: number
    pickUpLongitude: number
    dropOffLocation: string
    dropOffLatitude: number
    dropOffLongitude: number
    transPortDate: string
    animalId: string
    isBondedPair: boolean
    bondedPairId: string | null
    vetId: string | null
    driverId: string | null
    shelterId: string
    isVetClearanceRequired: boolean
    vetClearanceType: TransportVetClearanceType
    vetClearanceRequestId: string | null
    status: TransportStatus
    paymentMode: string
    paymentEnabled: boolean
    createdAt: string
    updatedAt: string
    acceptedAt: string | null
  }
}

export interface AnimalResponse extends BaseResponse {
  data: Animal[]
}

export interface VeterinarianResponse extends BaseResponse {
  data: Veterinarian[]
}

export interface AvailabilityResponse extends BaseResponse {
  data: {
    id: string
    name: string
    species: string
    status: string
    isAvailableForTransport: boolean
    requirements: string[]
    restrictions: string[]
    lastVetCheck: string | null
    nextAvailableDate: string | null
  }
}

export interface CreateTransportResponse extends BaseResponse {
  data: {
    id: string
    transportNote: string
    priorityLevel: TransportPriority
    pickUpLocation: string
    pickUpLatitude: number
    pickUpLongitude: number
    dropOffLocation: string
    dropOffLatitude: number
    dropOffLongitude: number
    transPortDate: string
    animalId: string
    isBondedPair: boolean
    bondedPairId: string | null
    vetId: string | null
    driverId: string | null
    shelterId: string
    isVetClearanceRequired: boolean
    vetClearanceType: TransportVetClearanceType
    vetClearanceRequestId: string | null
    status: TransportStatus
    paymentMode: string
    paymentEnabled: boolean
    createdAt: string
    updatedAt: string
    acceptedAt: string | null
  }
}








