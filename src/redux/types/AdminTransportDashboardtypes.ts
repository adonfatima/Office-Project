export interface TransportGraphData {
  dayName: string;
  date: string;
  total: number;
}

export interface OperationalGraphData {
  dayName: string;
  date: string;
  activeTrips: number;
  completedTransports: number;
  totalAnimalsRescued: number;
}

export interface Range {
  from: string;
  to: string;
}

export interface TransportGraphResponse {
  success: boolean;
  message: string;
  data: {
    range: Range;
    graph: TransportGraphData[];
  };
}

export interface OperationalOverviewResponse {
  success: boolean;
  message: string;
  data: {
    range: Range;
    graph: OperationalGraphData[];
  };
}

export interface AdminTransportDashboardState {
  transportGraphData: TransportGraphData[];
  operationalOverviewData: OperationalGraphData[];
  selectedTimeRange: string;
  range: Range;
  loading: boolean;
  error: string | null;
}

export type TimeFilter = 'LAST_7_DAYS' | 'LAST_15_DAYS' | 'LAST_30_DAYS' | 'THIS_WEEK' | 'THIS_MONTH';