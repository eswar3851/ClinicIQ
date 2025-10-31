import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { DataService } from '../../../core/services/data.service';
import { Appointment } from '../../../core/interfaces/appointment.interface';
import { LabReport } from '../../../core/interfaces/lab-report.interface';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  userName = '';
  upcomingAppointments: Appointment[] = [];
  recentReports: LabReport[] = [];
  currentUserId = '';

  constructor(
    private authService: AuthService,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.userName = user.name;
        this.currentUserId = user.id;
        this.loadData();
      }
    });
  }

  loadData(): void {
    this.dataService.getAppointmentsByPatient(this.currentUserId).subscribe(appointments => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      this.upcomingAppointments = appointments
        .filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate >= today && apt.status === 'Scheduled';
        })
        .sort((a, b) => {
          const dateA = new Date(a.date + 'T' + a.time);
          const dateB = new Date(b.date + 'T' + b.time);
          return dateA.getTime() - dateB.getTime();
        })
        .slice(0, 3);
    });

    this.dataService.getLabReportsByPatient(this.currentUserId).subscribe(reports => {
      this.recentReports = reports
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Completed':
        return 'px-2 py-1 bg-green-100 text-green-800 rounded text-xs';
      case 'Pending':
        return 'px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs';
      default:
        return 'px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs';
    }
  }
}

