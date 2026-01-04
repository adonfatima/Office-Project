/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ShelterAdmin {
  id: string;
  name: string;
  email: string;
}

export interface SingleShelterResponse {
  success: boolean;
  message: string;
  data: Shelter;
}

export interface ShelterDocument {
  documentId: string;
  url: string;
  name: string;
  type: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  mimeType: string;
  size: number;
  originalName: string;
}

export interface Shelter {
  id: string;
  name: string;
  address: string;
  phone: string;
  description: string;
  logoUrl: string | null;
  startTime: string;
  endTime: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE" | "INACTIVE";
  createdAt: string;
  updatedAt: string;
  admins: ShelterAdmin[];
  managers: any[];
  documents: ShelterDocument[];
  animals: any[];
  transports: any[];
  animalsNumber: number;
  transportsNumber: number;
}

export interface SheltersResponse {
  success: boolean;
  message: string;
  data: Shelter[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data: any | null;
}

export interface ApproveShelterPayload {
  shelterId: string;
  approved: boolean;
}

export interface ApproveDocumentPayload {
  documentId: string;
  approved: boolean;
}

export interface DeleteShelterPayload {
  shelterId: string;
}

export interface ShelterState {
  shelters: Shelter[];
  loading: boolean;
  error: string | null;
  totalShelters: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

export interface ShelterFilterParams {
  page?: number;
  limit?: number;
  status?: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE" | "INACTIVE" | "ALL";
  search?: string;
}
