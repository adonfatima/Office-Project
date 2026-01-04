export interface VetClearanceRequest {
  id: string;
  patientName: string;
  clinicName: string;
  note: string;
  type: string;
  status: 
    | "PENDING_REVIEW"
    | "APPROVED"
    | "COMPLETED"
    | "AWAITING_VACCINE_CHECK";
  dateTime: string;
  payment: "PENDING" | "CONFIRMED" | "CANCELLED";
  tripId?: string;
  animalName?: string;
  shelterName?: string;
  vaccineName?: string;
}

export interface VetClearanceResponse {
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

export interface VetClearanceParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  dateFilter?: string;
}