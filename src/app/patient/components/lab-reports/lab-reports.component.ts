import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../auth/services/auth.service';
import { DataService } from '../../../core/services/data.service';
import { LabReport } from '../../../core/interfaces/lab-report.interface';

@Component({
  selector: 'app-patient-lab-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lab-reports.component.html'
})
export class LabReportsComponent implements OnInit {
  labReports: LabReport[] = [];
  currentUserId = '';

  constructor(
    private authService: AuthService,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.currentUserId = user.id;
        this.loadReports();
      }
    });
  }

  loadReports(): void {
    this.dataService.getLabReportsByPatient(this.currentUserId).subscribe(reports => {
      this.labReports = reports.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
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

  formatResults(results: Record<string, any>): string {
    return JSON.stringify(results, null, 2);
  }

  downloadReport(url: string): void {
    window.open(url, '_blank');
  }
}

