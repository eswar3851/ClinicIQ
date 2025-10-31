import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../../core/services/data.service';
import { Analytics } from '../../../core/interfaces/analytics.interface';
import { Appointment } from '../../../core/interfaces/appointment.interface';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  analytics: Analytics | null = null;
  upcomingAppointments: Appointment[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadAnalytics();
    this.loadUpcomingAppointments();
  }

  loadAnalytics(): void {
    this.dataService.getAnalytics().subscribe(data => {
      this.analytics = data;
    });
  }

  loadUpcomingAppointments(): void {
    this.dataService.getAppointments().subscribe(appointments => {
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
        .slice(0, 5);
    });
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }
}

