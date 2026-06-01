export type RiskLevel = 'SAFE' | 'CONCERN' | 'HIGH_RISK';

export interface SurveyResponse {
  id: string;
  studentId: string;
  studentClass: string;
  answers: number[]; // 8 elements, 0-3 points
  totalScore: number; // 0-24 points
  riskScore: number; // Scale of 0-20 points
  riskLevel: RiskLevel;
  date: string;
}

export interface SupportRequest {
  id: string;
  studentId: string;
  studentClass: string;
  message: string;
  contactMethod?: string;
  date: string;
  status: 'PENDING' | 'RECEIVED' | 'RESOLVED';
}

export interface TeacherAlert {
  id: string;
  studentId: string;
  studentClass: string;
  riskScore: number;
  date: string;
  emailSent: boolean;
  status: 'MONITORING' | 'RESOLVED';
  notes?: string;
}
