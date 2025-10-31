export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  address: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalHistory?: string[];
  allergies?: string[];
}

