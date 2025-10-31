export interface Notification {
  id: string;
  type: 'appointment' | 'lab-report' | 'system' | 'reminder';
  title: string;
  message: string;
  date: string;
  read: boolean;
  recipientType: 'admin' | 'patient' | 'all';
  recipientId?: string;
  actionUrl?: string;
}

