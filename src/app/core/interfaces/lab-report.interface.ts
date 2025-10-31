export interface LabReport {
  id: string;
  patientId: string;
  patientName: string;
  type: string;
  date: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  results?: Record<string, any>;
  notes?: string;
  fileUrl?: string;
}

