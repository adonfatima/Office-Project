export interface AnimalInfo {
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
  bondedWithId: string | null;
  shelterId: string;
  imageId: string | null;
  imageUrl: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ShelterInfo {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  description: string | null;
  logoId: string | null;
  logoUrl: string | null;
  startTime: string;
  endTime: string;
  workingDays: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransportInfo {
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
  vetId: string;
  driverId: string;
  shelterId: string;
  isVetClearanceRequired: boolean;
  vetClearanceType: string;
  vetClearanceRequestId: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  animal: AnimalInfo;
  shelter: ShelterInfo;
}

export interface Appointment {
  id: string;
  appointmentDate: string;
  transportDate: string;
  status: "SCHEDULED" | "COMPLETED" | "MISSED" | "CANCELLED";
  location: string | null;
  latitude: number | null;
  longitude: number | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  animalInfo: AnimalInfo;
  shelterInfo: ShelterInfo;
  transportInfo: TransportInfo;
  requestId: string;
}

export interface AppointmentResponse {
  id: string;
  requestId: string;
  veterinarianId: string;
  appointmentDate: string;
  location: string | null;
  latitude: number | null;
  longitude: number | null;
  notes: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppointmentsListResponse {
  success: boolean;
  message: string;
  data: Appointment[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface AppointmentDetailResponse {
  success: boolean;
  message: string;
  data: Appointment;
}

export interface UpdateAppointmentStatusResponse {
  success: boolean;
  message: string;
  data: AppointmentResponse;
}

export interface AppointmentFilterParams {
  page?: number;
  limit?: number;
  search?: string;
  dateFilter?: string;
  status?: string;
}

export interface UpdateAppointmentStatusParams {
  id: string;
  status: string;
}