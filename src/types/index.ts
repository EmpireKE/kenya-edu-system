export type CBCGrade = 'EE' | 'ME' | 'AE' | 'BE';

export interface Student {
  id: string;
  name: string;
  admissionNo: string;
  grade: string;
  gender: 'Male' | 'Female';
  dob: string;
  guardianName: string;
  contact: string;
}

export interface Staff {
  id: string;
  name: string;
  tscNumber?: string;
  role: string;
  email: string;
  phone: string;
}

export interface LearningArea {
  id: string;
  name: string;
}

export interface Assessment {
  id: string;
  studentId: string;
  learningAreaId: string;
  term: 1 | 2 | 3;
  year: number;
  grade: CBCGrade;
  remarks: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  amountPaid: number;
  totalFee: number;
  balance: number;
  lastPaymentDate: string;
}