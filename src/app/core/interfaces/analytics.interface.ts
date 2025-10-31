export interface Analytics {
  totalPatients: number;
  totalAppointments: number;
  upcomingAppointments: number;
  revenue: {
    today: number;
    thisMonth: number;
    thisYear: number;
  };
  appointmentsByType: {
    type: string;
    count: number;
  }[];
  appointmentsByStatus: {
    status: string;
    count: number;
  }[];
  dailyVisits: {
    date: string;
    count: number;
  }[];
  monthlyTrends: {
    month: string;
    appointments: number;
    revenue: number;
  }[];
}

