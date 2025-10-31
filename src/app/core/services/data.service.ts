import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Patient } from '../interfaces/patient.interface';
import { Appointment } from '../interfaces/appointment.interface';
import { LabReport } from '../interfaces/lab-report.interface';
import { Notification } from '../interfaces/notification.interface';
import { Analytics } from '../interfaces/analytics.interface';

// Mock data - In production, these would come from HTTP calls
import patientsData from '../../../data/patients.json';
import appointmentsData from '../../../data/appointments.json';
import labReportsData from '../../../data/lab-reports.json';
import notificationsData from '../../../data/notifications.json';
import analyticsData from '../../../data/analytics.json';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private patients: Patient[] = patientsData as Patient[];
  private appointments: Appointment[] = appointmentsData as Appointment[];
  private labReports: LabReport[] = labReportsData as LabReport[];
  private notifications: Notification[] = notificationsData as Notification[];
  private analytics: Analytics = analyticsData as Analytics;

  // Patients
  getPatients(): Observable<Patient[]> {
    return of(this.patients).pipe(delay(300));
  }

  getPatient(id: string): Observable<Patient | undefined> {
    return of(this.patients.find(p => p.id === id)).pipe(delay(200));
  }

  addPatient(patient: Patient): Observable<Patient> {
    this.patients.push(patient);
    return of(patient).pipe(delay(300));
  }

  updatePatient(id: string, patient: Partial<Patient>): Observable<Patient> {
    const index = this.patients.findIndex(p => p.id === id);
    if (index !== -1) {
      this.patients[index] = { ...this.patients[index], ...patient };
      return of(this.patients[index]).pipe(delay(300));
    }
    return of({} as Patient).pipe(delay(300));
  }

  deletePatient(id: string): Observable<boolean> {
    this.patients = this.patients.filter(p => p.id !== id);
    return of(true).pipe(delay(200));
  }

  // Appointments
  getAppointments(): Observable<Appointment[]> {
    return of(this.appointments).pipe(delay(300));
  }

  getAppointment(id: string): Observable<Appointment | undefined> {
    return of(this.appointments.find(a => a.id === id)).pipe(delay(200));
  }

  getAppointmentsByPatient(patientId: string): Observable<Appointment[]> {
    return of(this.appointments.filter(a => a.patientId === patientId)).pipe(delay(200));
  }

  addAppointment(appointment: Appointment): Observable<Appointment> {
    this.appointments.push(appointment);
    return of(appointment).pipe(delay(300));
  }

  updateAppointment(id: string, appointment: Partial<Appointment>): Observable<Appointment> {
    const index = this.appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      this.appointments[index] = { ...this.appointments[index], ...appointment };
      return of(this.appointments[index]).pipe(delay(300));
    }
    return of({} as Appointment).pipe(delay(300));
  }

  deleteAppointment(id: string): Observable<boolean> {
    this.appointments = this.appointments.filter(a => a.id !== id);
    return of(true).pipe(delay(200));
  }

  // Lab Reports
  getLabReports(): Observable<LabReport[]> {
    return of(this.labReports).pipe(delay(300));
  }

  getLabReport(id: string): Observable<LabReport | undefined> {
    return of(this.labReports.find(r => r.id === id)).pipe(delay(200));
  }

  getLabReportsByPatient(patientId: string): Observable<LabReport[]> {
    return of(this.labReports.filter(r => r.patientId === patientId)).pipe(delay(200));
  }

  addLabReport(report: LabReport): Observable<LabReport> {
    this.labReports.push(report);
    return of(report).pipe(delay(300));
  }

  deleteLabReport(id: string): Observable<boolean> {
    this.labReports = this.labReports.filter(r => r.id !== id);
    return of(true).pipe(delay(200));
  }

  // Notifications
  getNotifications(recipientType?: 'admin' | 'patient', recipientId?: string): Observable<Notification[]> {
    let filtered = this.notifications;
    if (recipientType) {
      filtered = filtered.filter(n => n.recipientType === recipientType || n.recipientType === 'all');
    }
    if (recipientId) {
      filtered = filtered.filter(n => !n.recipientId || n.recipientId === recipientId);
    }
    return of(filtered).pipe(delay(200));
  }

  markNotificationAsRead(id: string): Observable<boolean> {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
    }
    return of(true).pipe(delay(100));
  }

  addNotification(notification: Notification): Observable<Notification> {
    this.notifications.unshift(notification);
    return of(notification).pipe(delay(200));
  }

  // Analytics
  getAnalytics(): Observable<Analytics> {
    return of(this.analytics).pipe(delay(400));
  }
}

