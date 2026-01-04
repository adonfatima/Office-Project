export interface VetCertificationStats {
  currentCertificationStatus: number;
  pendingCertificationStatus: number;
  totalCertificationRequests: number;
  incomingAnimalsForCertification: number;
  completed: number;
}

export interface VetChartStats {
  total: number;
  totalPercentage: number;
  inProgress: number;
  pending: number;
  active: number;
  completed: number;
}

export interface TransportApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface TransportState {
  certificationStats: VetCertificationStats | null;
  chartStats: VetChartStats | null;
  loading: boolean;
  error: string | null;
}