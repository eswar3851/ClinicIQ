import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/services/data.service';
import { Analytics } from '../../../core/interfaces/analytics.interface';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-admin-analytics',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './analytics.component.html'
})
export class AnalyticsComponent implements OnInit {
  analytics: Analytics | null = null;
  
  typeChartType: ChartType = 'pie';
  typeChartData: ChartData<'pie'> = {
    labels: [],
    datasets: [{ data: [], backgroundColor: [] }]
  };

  dailyChartType: ChartType = 'line';
  dailyChartData: ChartData<'line'> = {
    labels: [],
    datasets: []
  };

  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true
  };

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadAnalytics();
  }

  loadAnalytics(): void {
    this.dataService.getAnalytics().subscribe(data => {
      this.analytics = data;
      
      // Update charts
      if (data.appointmentsByType) {
        this.typeChartData = {
          labels: data.appointmentsByType.map(a => a.type),
          datasets: [{
            data: data.appointmentsByType.map(a => a.count),
            backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#f59e0b']
          }]
        };
      }

      if (data.dailyVisits) {
        this.dailyChartData = {
          labels: data.dailyVisits.map(d => new Date(d.date).toLocaleDateString()),
          datasets: [{
            label: 'Visits',
            data: data.dailyVisits.map(d => d.count),
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4
          }]
        };
      }
    });
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US').format(value);
  }
}
