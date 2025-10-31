import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/services/data.service';
import { LabReport } from '../../../core/interfaces/lab-report.interface';

@Component({
  selector: 'app-admin-lab-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lab-reports.component.html'
})
export class LabReportsComponent implements OnInit {
  labReports: LabReport[] = [];
  selectedReport: LabReport | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.dataService.getLabReports().subscribe(reports => {
      this.labReports = reports;
    });
  }

  viewReport(report: LabReport): void {
    this.selectedReport = report;
  }

  deleteReport(id: string): void {
    if (confirm('Are you sure you want to delete this lab report?')) {
      this.dataService.deleteLabReport(id).subscribe(() => {
        this.loadReports();
      });
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Completed':
        return 'px-2 py-1 bg-green-100 text-green-800 rounded text-sm';
      case 'Pending':
        return 'px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm';
      default:
        return 'px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm';
    }
  }

  formatResults(results: Record<string, any>): string {
    return JSON.stringify(results, null, 2);
  }

  closeModal(): void {
    this.selectedReport = null;
  }
}

