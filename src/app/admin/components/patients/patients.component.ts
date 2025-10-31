import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../core/services/data.service';
import { Patient } from '../../../core/interfaces/patient.interface';

@Component({
  selector: 'app-admin-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patients.component.html'
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  showModal = false;
  editingPatient: Patient | null = null;
  formData: Partial<Patient> = {};

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.dataService.getPatients().subscribe(patients => {
      this.patients = patients;
    });
  }

  openAddModal(): void {
    this.editingPatient = null;
    this.formData = {};
    this.showModal = true;
  }

  editPatient(patient: Patient): void {
    this.editingPatient = patient;
    this.formData = { ...patient };
    this.showModal = true;
  }

  savePatient(): void {
    if (this.editingPatient) {
      this.dataService.updatePatient(this.editingPatient.id, this.formData).subscribe(() => {
        this.loadPatients();
        this.closeModal();
      });
    } else {
      const newPatient: Patient = {
        id: Date.now().toString(),
        name: this.formData.name!,
        email: this.formData.email!,
        phone: this.formData.phone!,
        dob: this.formData.dob!,
        address: this.formData.address || '',
        medicalHistory: [],
        allergies: []
      };
      this.dataService.addPatient(newPatient).subscribe(() => {
        this.loadPatients();
        this.closeModal();
      });
    }
  }

  deletePatient(id: string): void {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.dataService.deletePatient(id).subscribe(() => {
        this.loadPatients();
      });
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.editingPatient = null;
    this.formData = {};
  }
}

