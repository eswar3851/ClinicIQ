import { Routes } from '@angular/router';

export const patientRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'appointments',
    loadComponent: () => import('./components/appointments/appointments.component').then(m => m.AppointmentsComponent)
  },
  {
    path: 'appointments/:id',
    loadComponent: () => import('./components/appointment-detail/appointment-detail.component').then(m => m.AppointmentDetailComponent)
  },
  {
    path: 'lab-reports',
    loadComponent: () => import('./components/lab-reports/lab-reports.component').then(m => m.LabReportsComponent)
  }
];

