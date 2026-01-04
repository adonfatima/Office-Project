// src/redux/features/shelterDashboard/shelterDashTypes.ts

// Main dashboard stats
export interface ShelterStatItem {
  total: number;
  moreThanLastMonth: string;
  label: string;
}

export interface ShelterStatsData {
  activeTrips: ShelterStatItem;
  totalTrips: ShelterStatItem;
  completedTrips: ShelterStatItem;
  totalAnimalRescued: ShelterStatItem;
  driverAvailable: ShelterStatItem;
}

export interface ShelterStatsResponse {
  success: boolean;
  message: string;
  data: ShelterStatsData;
}

// Chart stats
export interface ShelterChartData {
  percentCompleted: number;
  pending: number;
  active: number;
  inTransit: number;
  completed: number;
}

export interface ShelterChartResponse {
  success: boolean;
  message: string;
  data: ShelterChartData;
}

// Trip stats
export interface ShelterTripData {
  currentPercentage: number;
  pendingPercentage: number;
  totalTrips: number;
  activeTrips: number;
  completedTrips: number;
  incomingAnimals: number;
}

export interface ShelterTripResponse {
  success: boolean;
  message: string;
  data: ShelterTripData;
}

// Dashboard card data for UI
export interface DashboardCardData {
  title: string;
  amount: string | number;
  change: string;
  unit: string;
  icon: string;
  label?: string; // Optional label from API
}

// Slice state
export interface ShelterDashboardState {
  stats: ShelterStatsData | null;
  chartStats: ShelterChartData | null;
  tripStats: ShelterTripData | null;
  dashboardCards: DashboardCardData[];
  loading: boolean;
  error: string | null;
}