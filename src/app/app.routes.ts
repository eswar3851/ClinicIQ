import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./auth/auth.routes').then(m => m.authRoutes)
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then(m => m.adminRoutes),
    data: { requiresAuth: true, role: 'admin' }
  },
  {
    path: 'patient',
    loadChildren: () => import('./patient/patient.routes').then(m => m.patientRoutes),
    data: { requiresAuth: true, role: 'patient' }
  },
  {
    path: '**',
    redirectTo: ''
  }
];

