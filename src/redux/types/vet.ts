export interface VetDocument {
  documentId: string;
  fileId: string;
  url: string;
  name: string;
  type: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
  mimeType: string;
  size: number;
  originalName: string;
}

export interface Vet {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string | null;
  license: string | null;
  description: string | null;
  startTime: string;
  endTime: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'SUSPENDED';
  createdAt: string;
  updatedAt: string;
  documents: VetDocument[];
}

export interface VetsResponse {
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

export interface SingleVetResponse {
  success: boolean;
  message: string;
  data: Vet;
}

export interface BaseResponse {
  success: boolean;
  message: string;
  data: null;
}

export interface VetFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: 'APPROVED' | 'PENDING' | 'REJECTED' | 'SUSPENDED';
}

export interface ApproveDocumentRequest {
  approved: boolean;
}
