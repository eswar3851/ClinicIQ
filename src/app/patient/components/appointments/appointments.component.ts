import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../auth/services/auth.service';
import { DataService } from '../../../core/services/data.service';
import { Appointment } from '../../../core/interfaces/appointment.interface';
import { Patient } from '../../../core/interfaces/patient.interface';

@Component({
  selector: 'app-patient-appointments',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './appointments.component.html'
})
export class AppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  showBookingForm = false;
  currentUserId = '';
  newAppointment: Partial<Appointment> = {
    doctorName: '',
    date: '',
    time: '09:00',
    type: 'Checkup',
    status: 'Scheduled'
  };
  minDate: string;
  timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '13:00', '13:30', '14:00', '14:30', '15:00',
    '15:30', '16:00', '16:30', '17:00'
  ];

  constructor(
    private authService: AuthService,
    private dataService: DataService,
    private router: Router
  ) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.minDate = tomorrow.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.currentUserId = user.id;
        this.loadAppointments();
      }
    });
  }

  loadAppointments(): void {
    this.dataService.getAppointmentsByPatient(this.currentUserId).subscribe(appointments => {
      this.appointments = appointments.sort((a, b) => {
        const dateA = new Date(a.date + 'T' + a.time);
        const dateB = new Date(b.date + 'T' + b.time);
        return dateB.getTime() - dateA.getTime();
      });
    });
  }

  bookAppointment(): void {
    this.dataService.getPatient(this.currentUserId).subscribe(patient => {
      if (patient) {
        const appointment: Appointment = {
          id: Date.now().toString(),
          patientId: this.currentUserId,
          patientName: patient.name,
          doctorName: this.newAppointment.doctorName!,
          date: this.newAppointment.date!,
          time: this.newAppointment.time!,
          type: this.newAppointment.type as any,
          status: 'Scheduled',
          prescriptions: [],
          labReports: []
        };
        this.dataService.addAppointment(appointment).subscribe(() => {
          this.loadAppointments();
          this.showBookingForm = false;
          this.newAppointment = {
            doctorName: '',
            date: '',
            time: '09:00',
            type: 'Checkup',
            status: 'Scheduled'
          };
        });
      }
    });
  }
}

