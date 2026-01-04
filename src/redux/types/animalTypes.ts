// src/redux/types/animalTypes.ts
export interface Animal {
  id: string;
  name: string;
  breed: string;
  age: number;
  weight: number;
  species: string;
  gender: string;
  color: string;
  specialNeeds: string | null;
  medicalNotes: string | null;
  behaviorNotes: string | null;
  imageUrl: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface Shelter {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  status: string;
}

export interface Transport {
  id: string;
  transportNote: string;
  priorityLevel: string;
  status: string;
  transPortDate: string;
}

export interface VetClearanceRequest {
  id: string;
  animalId: string;
  vetClearance: string;
  status: 'CERTIFIED' | 'PENDING_REVIEW' | 'PENDING_EVALUATION' | 'REJECTED' | 'NOT_FIT' | 'NEEDS_VISIT';
  veterinarianId: string;
  veterinarianName: string;
  notFitReasons: string[];
  createdAt: string;
  updatedAt: string;
  transPortDate: string;
  needsReview: boolean;
  needsEvaluation: boolean;
  needsVisit: boolean;
  animalInfo: Animal;
  shelterInfo: Shelter;
  transport: Transport;
}

export interface VetClearanceRequestDetail {
  id: string;
  animalId: string;
  status: string;
  transPortDate: string;
  veterinarianName: string;
  transportNote: string;
  animalName: string;
  animalBreed: string;
  shelterName: string;
  needsReview: boolean;
  needsEvaluation: boolean;
  needsVisit: boolean;
}

export interface GetClearanceRequestsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  dateFilter?: string;
}

export interface GetClearanceRequestsResponse {
  success: boolean;
  message: string;
  data: VetClearanceRequest[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface GetSingleClearanceRequestResponse {
  success: boolean;
  message: string;
  data: VetClearanceRequestDetail;
}

export interface ActionRequestPayload {
  id: string;
  action: 'APPROVE' | 'REJECT' | 'FIT_FOR_TRANSPORT';
}

export interface ScheduleAppointmentPayload {
  id: string;
  appointmentDate: string;
}

export interface ScheduleAppointmentResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    requestId: string;
    veterinarianId: string;
    appointmentDate: string;
    status: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface AnimalState {
  clearanceRequests: VetClearanceRequest[];
  selectedRequest: VetClearanceRequestDetail | null;
  loading: boolean;
  error: string | null;
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}