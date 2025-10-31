# Data and API Integration Guide

## Current Implementation (Mock Data)

ClinicIQ currently uses mock data stored in JSON files under `src/data/`:
- `patients.json`
- `appointments.json`
- `lab-reports.json`
- `notifications.json`
- `analytics.json`

## Data Service

The `DataService` (`src/app/core/services/data.service.ts`) provides methods for all data operations:

### Patients
- `getPatients()`: Get all patients
- `getPatient(id)`: Get patient by ID
- `addPatient(patient)`: Create new patient
- `updatePatient(id, patient)`: Update patient
- `deletePatient(id)`: Delete patient

### Appointments
- `getAppointments()`: Get all appointments
- `getAppointment(id)`: Get appointment by ID
- `getAppointmentsByPatient(patientId)`: Get patient's appointments
- `addAppointment(appointment)`: Create appointment
- `updateAppointment(id, appointment)`: Update appointment
- `deleteAppointment(id)`: Delete appointment

### Lab Reports
- `getLabReports()`: Get all lab reports
- `getLabReport(id)`: Get lab report by ID
- `getLabReportsByPatient(patientId)`: Get patient's lab reports
- `addLabReport(report)`: Create lab report
- `deleteLabReport(id)`: Delete lab report

### Notifications
- `getNotifications(recipientType?, recipientId?)`: Get notifications
- `markNotificationAsRead(id)`: Mark as read
- `addNotification(notification)`: Create notification

### Analytics
- `getAnalytics()`: Get analytics data

## Integrating Real API

To replace mock data with real API calls:

1. **Update DataService**
   Replace mock data methods with HTTP calls:

   \`\`\`typescript
   import { HttpClient } from '@angular/common/http';
   import { Observable } from 'rxjs';

   @Injectable({
     providedIn: 'root'
   })
   export class DataService {
     private apiUrl = 'https://api.yoursite.com/api';

     constructor(private http: HttpClient) {}

     getPatients(): Observable<Patient[]> {
       return this.http.get<Patient[]>(`\${this.apiUrl}/patients`);
     }

     // ... update all methods similarly
   }
   \`\`\`

2. **Add HttpClient Module**
   Update `app.config.ts`:
   \`\`\`typescript
   import { provideHttpClient } from '@angular/common/http';

   export const appConfig: ApplicationConfig = {
     providers: [
       // ... other providers
       provideHttpClient()
     ]
   };
   \`\`\`

3. **Add Error Handling**
   Implement error handling and loading states:

   \`\`\`typescript
   getPatients(): Observable<Patient[]> {
     return this.http.get<Patient[]>(`\${this.apiUrl}/patients`)
       .pipe(
         catchError(this.handleError<Patient[]>('getPatients', []))
       );
   }
   \`\`\`

4. **Update Authentication**
   Add authentication headers:

   \`\`\`typescript
   private getAuthHeaders() {
     return {
       headers: {
         'Authorization': `Bearer \${this.authToken}`
       }
     };
   }
   \`\`\`

## Data Interfaces

All data structures are defined in `src/app/core/interfaces/`:
- `patient.interface.ts`
- `appointment.interface.ts`
- `lab-report.interface.ts`
- `notification.interface.ts`
- `analytics.interface.ts`

These interfaces remain the same when switching from mock to real API.

