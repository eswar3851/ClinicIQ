import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../../core/services/data.service';
import { Patient } from '../../../core/interfaces/patient.interface';
import { Appointment } from '../../../core/interfaces/appointment.interface';

@Component({
  selector: 'app-admin-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.component.html'
})
export class BookingComponent {
  patients: Patient[] = [];
  appointment: Partial<Appointment> = {
    patientId: '',
    doctorName: '',
    date: '',
    time: '09:00',
    type: 'Checkup',
    status: 'Scheduled'
  };
  loading = false;
  success = false;
  minDate: string;

  timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '13:00', '13:30', '14:00', '14:30', '15:00',
    '15:30', '16:00', '16:30', '17:00'
  ];

  constructor(
    private dataService: DataService,
    private router: Router
  ) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.minDate = tomorrow.toISOString().split('T')[0];
    this.loadPatients();
  }

  loadPatients(): void {
    this.dataService.getPatients().subscribe(patients => {
      this.patients = patients;
    });
  }

  onSubmit(): void {
    if (this.loading) return;

    this.loading = true;
    this.success = false;

    const patient = this.patients.find(p => p.id === this.appointment.patientId);
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      patientId: this.appointment.patientId!,
      patientName: patient?.name || '',
      doctorName: this.appointment.doctorName!,
      date: this.appointment.date!,
      time: this.appointment.time!,
      type: this.appointment.type as any,
      status: 'Scheduled',
      notes: this.appointment.notes || '',
      prescriptions: [],
      labReports: []
    };

    this.dataService.addAppointment(newAppointment).subscribe(() => {
      this.loading = false;
      this.success = true;
      setTimeout(() => {
        this.router.navigate(['/admin']);
      }, 1500);
    });
  }

  cancel(): void {
    this.router.navigate(['/admin']);
  }
}

