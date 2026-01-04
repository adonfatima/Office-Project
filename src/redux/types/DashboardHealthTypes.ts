export interface HealthReportStats {
  totalCount: number;
  approvedCount: number;
  pendingCount: number;
  rejectedCount: number;
}

export interface HealthReportStatsResponse {
  success: boolean;
  message: string;
  data: HealthReportStats;
}