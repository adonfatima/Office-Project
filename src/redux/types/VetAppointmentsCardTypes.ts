export interface VetAppointmentsStats {
  timezoneUsed: string;
  todayRangeUTC: {
    startOfToday: string;
    endOfToday: string;
  };
  todayAppointments: number;
  upcomingAppointments: number;
  totalAppointments: number;
  completedAppointments: number;
}

export interface VetAppointmentsStatsResponse {
  success: boolean;
  message: string;
  data: VetAppointmentsStats;
}

export interface VetAppointmentsCardState {
  stats: VetAppointmentsStats | null;
  isLoading: boolean;
  error: string | null;
}