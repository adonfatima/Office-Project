export interface HealthReport {
  id: string;
  reportType: string;
  note: string;
  status: string;
  reportUrl: string;
  createdAt: string;
  updatedAt: string;
  veterinarian: {
    id: string;
    name: string;
    phone: string;
    email: string;
  };
  animal: {
    id: string;
    name: string;
    breed: string;
    species: string;
    gender: string;
    age: number;
    weight: number;
    color: string | null;
    shelter: string | null;
    imageUrl: string | null;
  };
  file: {
    id: string;
    url: string;
  };
}

export interface HealthReportResponse {
  id: string;
  veterinarianId: string;
  animalId: string;
  reportType: string;
  note: string;
  reportId: string;
  reportIdUrl: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  animal: {
    id: string;
    name: string;
    breed: string;
    age: number;
    weight: number;
    species: string;
    gender: string;
    color: string | null;
    specialNeeds: string | null;
    medicalNotes: string | null;
    behaviorNotes: string | null;
    bondedWithId: string | null;
    shelterId: string | null;
    imageId: string | null;
    imageUrl: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
  };
  veterinarian: {
    id: string;
    phone: string;
    license: string;
    description: string;
    startTime: string;
    endTime: string;
    workingDays: string[];
    status: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
  };
  report: {
    id: string;
    filename: string;
    originalFilename: string;
    path: string;
    url: string;
    fileType: string;
    mimeType: string;
    size: number;
    createdAt: string;
    updatedAt: string;
  };
}

export interface HealthReportsListResponse {
  success: boolean;
  message: string;
  data: HealthReport[];
  metadata: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface SingleHealthReportResponse {
  success: boolean;
  message: string;
  data: HealthReport;
}

export interface CreateHealthReportResponse {
  success: boolean;
  message: string;
  data: HealthReportResponse;
}

export interface CreateHealthReportRequest {
  report: File;
  animalId?: string;
  name: string;
  breed: string;
  species: string;
  gender: string;
  reportType: string;
  note: string;
}

export interface GetHealthReportsParams {
  page?: number;
  limit?: number;
  search?: string;
  dateFilter?: string;
  status?: string;
}

// export interface HealthReport {
//   id: string;
//   reportType: string;
//   note: string;
//   status: string;
//   reportUrl: string;
//   createdAt: string;
//   updatedAt: string;
//   veterinarian: {
//     id: string;
//     name: string;
//     phone: string;
//     email: string;
//   };
//   animal: {
//     id: string;
//     name: string;
//     breed: string;
//     species: string;
//     gender: string;
//     age: number;
//     weight: number;
//     color: string | null;
//     shelter: string | null;
//     imageUrl: string | null;
//   };
//   file: {
//     id: string;
//     url: string;
//   };
// }

// export interface HealthReportResponse {
//   id: string;
//   veterinarianId: string;
//   animalId: string;
//   reportType: string;
//   note: string;
//   reportId: string;
//   reportIdUrl: string;
//   status: string;
//   createdAt: string;
//   updatedAt: string;
//   animal: {
//     id: string;
//     name: string;
//     breed: string;
//     age: number;
//     weight: number;
//     species: string;
//     gender: string;
//     color: string | null;
//     specialNeeds: string | null;
//     medicalNotes: string | null;
//     behaviorNotes: string | null;
//     bondedWithId: string | null;
//     shelterId: string | null;
//     imageId: string | null;
//     imageUrl: string | null;
//     status: string;
//     createdAt: string;
//     updatedAt: string;
//   };
//   veterinarian: {
//     id: string;
//     phone: string;
//     license: string;
//     description: string;
//     startTime: string;
//     endTime: string;
//     workingDays: string[];
//     status: string;
//     userId: string;
//     createdAt: string;
//     updatedAt: string;
//   };
//   report: {
//     id: string;
//     filename: string;
//     originalFilename: string;
//     path: string;
//     url: string;
//     fileType: string;
//     mimeType: string;
//     size: number;
//     createdAt: string;
//     updatedAt: string;
//   };
// }

// export interface HealthReportsListResponse {
//   success: boolean;
//   message: string;
//   data: HealthReport[];
//   metadata: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPage: number;
//   };
// }

// export interface SingleHealthReportResponse {
//   success: boolean;
//   message: string;
//   data: HealthReport;
// }

// export interface CreateHealthReportResponse {
//   message: string;
//   data: HealthReportResponse;
// }

// export interface CreateHealthReportRequest {
//   report: File;
//   animalId?: string;
//   name: string;
//   breed: string;
//   species: string;
//   gender: string;
//   reportType: string;
//   note: string;
// }

// export interface GetHealthReportsParams {
//   page?: number;
//   limit?: number;
//   search?: string;
//   dateFilter?: string;
// }