// types/VetDashboardCardTypes.ts
export interface VetStatsData {
  pendingCertificates: {
    total: number;
    pending: number;
    moreThanLastMonth: string;
    label: string;
  };
  certifiedForTransport: {
    total: number;
    moreThanLastMonth: string;
    label: string;
  };
  animalRequiringVetVisit: {
    total: number;
    label: string;
  };
  transportRequest: {
    total: number;
    completed: number;
    approved: number;
    label: string;
  };
  healthCertificates: {
    total: number;
    moreThanLastMonth: string;
    label: string;
  };
}

export interface VetChartData {
  total: number;
  totalPercentage: number;
  inProgress: number;
  pending: number;
  active: number;
  completed: number;
}

export interface VetStatsResponse {
  success: boolean;
  message: string;
  data: VetStatsData;
}

export interface VetChartResponse {
  success: boolean;
  message: string;
  data: VetChartData;
}

export interface VetDashboardCardState {
  statsData: VetStatsData | null;
  chartData: VetChartData | null;
  loading: boolean;
  error: string | null;
}

// export interface VetStatsData {
//   pendingCertificates: {
//     total: number;
//     pending: number;
//     moreThanLastMonth: string;
//     label: string;
//   };
//   certifiedForTransport: {
//     total: number;
//     moreThanLastMonth: string;
//     label: string;
//   };
//   animalRequiringVetVisit: {
//     total: number;
//     label: string;
//   };
//   transportRequest: {
//     total: number;
//     completed: number;
//     approved: number;
//     label: string;
//   };
//   healthCertificates: {
//     total: number;
//     moreThanLastMonth: string;
//     label: string;
//   };
// }

// export interface VetStatsResponse {
//   success: boolean;
//   message: string;
//   data: VetStatsData;
// }

// export interface VetDashboardCardState {
//   data: VetStatsData | null;
//   loading: boolean;
//   error: string | null;
// }