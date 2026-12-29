export type Role = 'admin' | 'pengajar';

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  role: Role;
}

export interface Student {
  id: string;
  nis: string;
  name: string;
  birthDate: string;
  birthPlace: string;
  gender: 'L' | 'P';
  kelas: string;
  address: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  instruments: string[];
  level: string;
  schoolId: string;
  enrollDate: string;
  status: 'active' | 'inactive';
  photo?: string;
}

export interface Teacher {
  id: string;
  nip: string;
  name: string;
  birthDate: string;
  gender: 'L' | 'P';
  address: string;
  phone: string;
  email: string;
  instruments: string[];
  joinDate: string;
  status: 'active' | 'inactive';
  photo?: string;
}

export interface ReportCard {
  id: string;
  studentId: string;
  teacherId: string;
  period: string;
  semester: string;
  scores: ScoreItem[];
  attendance: number;
  totalMeetings: number;
  kelebihan: string;
  perbaikan: string;
  nilaiAkhir: string;
  komentarUmum: string;
  notes: string;
  createdAt: string;
}

export interface ScoreItem {
  aspect: string;
  subAspect: string;
  score: string;
  comment: string;
}

export interface Payment {
  id: string;
  studentId: string;
  type: 'spp' | 'registration' | 'exam' | 'other';
  amount: number;
  month: string;
  year: number;
  paidDate: string;
  paymentMethod: 'cash' | 'transfer';
  status: 'paid' | 'unpaid' | 'partial';
  paidAmount: number;
  notes: string;
  receiptNumber: string;
}

export interface SPPFormat {
  id: string;
  name: string;
  instrument: string;
  level: string;
  amount: number;
  description: string;
}

export interface Compensation {
  id: string;
  teacherId: string;
  schoolId: string;
  month: string;
  year: number;
  baseSalary: number;
  totalStudents: number;
  perStudentFee: number;
  bonus: number;
  deductions: number;
  totalAmount: number;
  status: 'pending' | 'paid';
  paidDate?: string;
  notes: string;
}

export interface Asset {
  id: string;
  name: string;
  category: string;
  brand: string;
  serialNumber: string;
  condition: 'baik' | 'cukup' | 'rusak_ringan' | 'rusak_berat';
  acquisitionDate: string;
  acquisitionPrice: number;
  location: string;
  status: 'available' | 'in_use' | 'maintenance' | 'retired';
  assignedTo?: string;
  notes: string;
  photo?: string;
}

export interface School {
  id: string;
  name: string;
  address: string;
  phone: string;
  principal: string;
  level: 'SD' | 'SMP' | 'SMA' | 'SMK' | 'TK' | 'Lainnya';
  status: 'active' | 'inactive';
  notes: string;
}

export interface Certificate {
  id: string;
  studentId: string;
  type: 'completion' | 'achievement' | 'participation';
  title: string;
  description: string;
  issuedDate: string;
  certificateNumber: string;
  instrument: string;
  level: string;
  signedBy: string;
}
