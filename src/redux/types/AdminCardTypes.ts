export interface AdminStatsResponse {
  success: boolean;
  message: string;
  data: AdminStatsData;
}

export interface AdminStatsData {
  activeTrips: StatItem;
  totalTrips: StatItem;
  completedTrips: StatItem;
  totalAnimalRescued: StatItem;
  totalDriver: StatItem;
  totalShelter: StatItem;
}

export interface StatItem {
  total: number;
  moreThanLastMonth: string;
  label: string;
}

export interface AdminCardData {
  title: string;
  amount: string;
  change: string;
  unit: string;
  icon: string;
}

export interface AdminCardState {
  statsData: AdminStatsData | null;
  formattedCards: AdminCardData[];
  isLoading: boolean;
  error: string | null;
}